{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  name = "visitor-management-system";

  buildInputs = with pkgs; [
    # Node / Angular
    nodejs_24
    nodePackages.npm
    pnpm
    nodePackages."@angular/cli"

    # Rust toolchain
    rustc
    cargo
    rustfmt
    clippy
    rust-analyzer

    # Tauri CLI
    cargo-tauri

    # Build tools
    pkg-config
    cmake
    openssl
    openssl.dev

    # Tauri / WebKitGTK runtime deps (Linux)
    webkitgtk_4_1
    gtk3
    libsoup_3
    glib
    cairo
    pango
    gdk-pixbuf
    atk
    librsvg
    dbus

    # For Tauri tray icon and notifications
    libayatana-appindicator

    # Windowing / display
    xdotool
    libxkbcommon

    # Tauri build-time extras
    file
  ];

  shellHook = ''
    echo "Visitor Management System – dev shell ready"
    echo "  node  : $(node --version)"
    echo "  npm   : $(npm --version)"
    echo "  pnpm  : $(pnpm --version)"
    echo "  ng    : $(ng version 2>/dev/null | head -1 || echo 'run: pnpm i inside project')"
    echo "  rustc : $(rustc --version)"
    echo "  tauri : $(cargo tauri --version 2>/dev/null || echo 'cargo-tauri available')"

    export PKG_CONFIG_PATH="${pkgs.openssl.dev}/lib/pkgconfig:${pkgs.webkitgtk_4_1.dev}/lib/pkgconfig:$PKG_CONFIG_PATH"
    export WEBKIT_DISABLE_COMPOSITING_MODE=1
  '';
}
