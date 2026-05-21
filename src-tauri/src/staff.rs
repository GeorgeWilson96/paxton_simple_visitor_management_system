use serde::{Deserialize, Serialize};
use std::fs;
use tauri::Manager;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StaffMember {
    pub id: String,
    pub name: String,
    pub department: String,
    pub email: String,
}

fn default_staff() -> Vec<StaffMember> {
    vec![
        StaffMember { id: "1".into(),
            name: "Alice Johnson".into(),
            department: "HR".into(),
            email: "alice.johnson@company.com".into()
        },
        StaffMember { id: "2".into(),
            name: "Bob Smith".into(),
            department: "Engineering".into(),
            email: "bob.smith@company.com".into()
        },
        StaffMember { id: "3".into(),
            name: "Carol Williams".into(),
            department: "Sales".into(),
            email: "carol.williams@company.com".into()
        },
        StaffMember { id: "4".into(),
            name: "David Brown".into(),
            department: "Finance".into(),
                email: "david.brown@company.com".into()
        },
        StaffMember { id: "5".into(),
            name: "Eve Davis".into(),
            department: "Engineering".into(),
            email: "eve.davis@company.com".into()
        },
        StaffMember { id: "6".into(),
            name: "Frank Miller".into(),
            department: "Operations".into(),
            email: "frank.miller@company.com".into()
        },
        StaffMember { id: "7".into(),
            name: "Grace Wilson".into(),
            department: "Marketing".into(),
            email: "grace.wilson@company.com".into()
        },
        StaffMember { id: "8".into(),
            name: "Henry Moore".into(),
            department: "Legal".into(),
                email: "henry.moore@company.com".into()
        },
    ]
}

fn staff_file_path(app: &tauri::AppHandle) -> std::path::PathBuf {
    app.path()
        .app_data_dir()
        .expect("failed to resolve app data dir")
        .join("staff.json")
}

#[tauri::command]
pub fn get_staff(app: tauri::AppHandle) -> Result<Vec<StaffMember>, String> {
    let path = staff_file_path(&app);

    if !path.exists() {
        // Seed defaults on first run
        let data = serde_json::to_string_pretty(&default_staff())
            .map_err(|e| e.to_string())?;
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(|e| e.to_string())?;
        }
        fs::write(&path, data).map_err(|e| e.to_string())?;
    }

    let raw = fs::read_to_string(&path).map_err(|e| e.to_string())?;
    serde_json::from_str(&raw).map_err(|e| e.to_string())
}
