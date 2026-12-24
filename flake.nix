{
  description = "Nasin, a calm app for learning Toki Pona";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs =
    { self, nixpkgs }:
    let
      eachSystem = nixpkgs.lib.genAttrs [
        "x86_64-linux"
        "aarch64-linux"
      ];
    in
    {
      packages = eachSystem (
        system:
        let
          pkgs = nixpkgs.legacyPackages.${system};
        in
        {
          default = pkgs.rustPlatform.buildRustPackage {
            pname = "nasin";
            inherit (pkgs.lib.importJSON ./package.json) version;
            src = self;

            cargoRoot = "src-tauri";
            buildAndTestSubdir = "src-tauri";
            cargoLock.lockFile = ./src-tauri/Cargo.lock;
            npmDeps = pkgs.importNpmLock { npmRoot = ./.; };

            nativeBuildInputs = with pkgs; [
              cargo-tauri
              cargo-tauri.hook
              importNpmLock.npmConfigHook
              nodejs
              pkg-config
              wrapGAppsHook4
            ];
            buildInputs = with pkgs; [
              glib-networking
              openssl
              webkitgtk_4_1
              gst_all_1.gst-plugins-base
              gst_all_1.gst-plugins-good
              gst_all_1.gst-plugins-bad
            ];

            preBuild = "cargo-tauri icon native/icons/icons.json -o src-tauri/icons";

            meta = {
              description = "Learn Toki Pona, one small step at a time";
              homepage = "https://nasin.redshark.online";
              license = with pkgs.lib.licenses; [
                mpl20
                cc-by-sa-40
              ];
              mainProgram = "nasin";
              platforms = pkgs.lib.platforms.linux;
            };
          };
        }
      );
    };
}
