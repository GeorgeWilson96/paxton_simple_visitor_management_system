use serde::{Deserialize, Serialize};
use std::fs;
use tauri::Manager;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Colours {
    pub topbar: String,
    pub check_in_tile: String,
    pub check_out_tile: String,
    pub visitor_tile: String,
    pub staff_tile: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppConfig {
    pub title: String,
    /// URL or absolute path to a logo image. Empty string = use default icon.
    pub logo_url: String,
    pub colours: Colours,
}

impl Default for AppConfig {
    fn default() -> Self {
        AppConfig {
            title: "Visitor Management".into(),
            logo_url: "".into(),
            colours: Colours {
                topbar:         "#3f51b5".into(),
                check_in_tile:  "#43a047".into(),
                check_out_tile: "#fb8c00".into(),
                visitor_tile:   "#1e88e5".into(),
                staff_tile:     "#5e35b1".into(),
            },
        }
    }
}

fn config_path(app: &tauri::AppHandle) -> std::path::PathBuf {
    app.path()
        .app_data_dir()
        .expect("failed to resolve app data dir")
        .join("config.json")
}

#[tauri::command]
pub fn get_config(app: tauri::AppHandle) -> Result<AppConfig, String> {
    let path = config_path(&app);

    if !path.exists() {
        let cfg = AppConfig::default();
        let json = serde_json::to_string_pretty(&cfg).map_err(|e| e.to_string())?;
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        fs::write(&path, json).map_err(|e| e.to_string())?;
        return Ok(cfg);
    }

    let raw = fs::read_to_string(&path).map_err(|e| e.to_string())?;
    serde_json::from_str(&raw).map_err(|e| e.to_string())
}
