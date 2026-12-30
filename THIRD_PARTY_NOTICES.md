# Third-party assets

The template bundles three variable WOFF2 fonts under the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). Keep each font and its accompanying copyright and license notice together when redistributing the template. The local files are served directly from `public/fonts/`.

| Family and embedded version | Copyright | Project and distribution metadata | Bundled notice |
| --- | --- | --- | --- |
| Space Grotesk 2.000 | Copyright 2020 The Space Grotesk Project Authors | [Upstream](https://github.com/floriankarsten/space-grotesk) · [Google Fonts](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/METADATA.pb) | [OFL.txt](public/fonts/space-grotesk/OFL.txt) |
| Inter 4.001 (git-66647c0bb) | Copyright 2016 The Inter Project Authors (font), Copyright 2020 The Inter Project Authors (distribution notice) | [Upstream](https://github.com/rsms/inter) · [Google Fonts](https://github.com/google/fonts/blob/main/ofl/inter/METADATA.pb) | [OFL.txt](public/fonts/inter/OFL.txt) |
| JetBrains Mono 2.211 | Copyright 2020 The JetBrains Mono Project Authors | [Upstream](https://github.com/JetBrains/JetBrainsMono) · [Google Fonts](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/METADATA.pb) | [OFL.txt](public/fonts/jetbrains-mono/OFL.txt) |

Inter's embedded copyright matches the [upstream notice](https://github.com/rsms/inter/blob/master/LICENSE.txt). The [Google Fonts license file](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt) carries the 2020 date. Both identify the same project and license. The embedded metadata and bundled notice are preserved unchanged.

## Verified Google Fonts distributions

On December 30, 2026, each WOFF2 file was downloaded independently from Google Fonts and compared with its bundled copy. All three pairs had identical SHA-256 checksums and matched byte for byte.

The identifiers in the download URLs refer to Google Fonts distribution versions. The table above lists the font versions embedded in the binaries.

| Family | Google Fonts WOFF2 download |
| --- | --- |
| Space Grotesk | [v22](https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2) |
| Inter | [v21](https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2) |
| JetBrains Mono | [v24](https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbV2o-flEEny0FZhsfKu5WU4xD7OwGtT0rU.woff2) |

### SHA-256 checksums

```text
a0d054c4af557de20afd6ca59f47ab353bcaec49c63ff04b6c9d39d0f8910557  public/fonts/space-grotesk/variable.woff2
b7d69bafd0704aab5f420a560e89d7d1d9794670d298c0f9c643313cc15fbe38  public/fonts/inter/variable.woff2
1e06740a02a443fb7f3eeda8fcaa685a0f6c620e3f01e6666e847295469ce3ad  public/fonts/jetbrains-mono/variable.woff2
```

## License scope

The favicon and demonstration diagrams are original template assets. No additional third-party images or icon sets are bundled.

The [MIT License](LICENSE) covers the original template code and demonstration assets. Each bundled font remains under its own SIL Open Font License 1.1.
