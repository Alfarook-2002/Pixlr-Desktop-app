!macro NSIS_HOOK_POSTINSTALL
  ; 1. Force RTX 4060 / High Performance GPU (falls back to iGPU if none)
  WriteRegStr HKCU "Software\Microsoft\DirectX\UserGpuPreferences" "$INSTDIR\Pixlr.exe" "GpuPreference=2;"

  ; 2. Associate .pxz files with Pixlr.exe & bundled icon
  WriteRegStr HKCU "Software\Classes\.pxz" "" "Pixlr.PXZFile"
  WriteRegStr HKCU "Software\Classes\Pixlr.PXZFile" "" "Pixlr Project File"
  WriteRegStr HKCU "Software\Classes\Pixlr.PXZFile\DefaultIcon" "" "$INSTDIR\png\pxz_file.ico,0"
  WriteRegStr HKCU "Software\Classes\Pixlr.PXZFile\shell\open\command" "" '"$INSTDIR\Pixlr.exe" "%1"'

  ; Notify Windows Explorer to refresh file icons immediately
  System::Call 'shell32.dll::SHChangeNotify(i, i, i, i) v (0x08000000, 0, 0, 0)'
!macroend

!macro NSIS_HOOK_POSTUNINSTALL
  DeleteRegValue HKCU "Software\Microsoft\DirectX\UserGpuPreferences" "$INSTDIR\Pixlr.exe"
  DeleteRegKey HKCU "Software\Classes\.pxz"
  DeleteRegKey HKCU "Software\Classes\Pixlr.PXZFile"
  System::Call 'shell32.dll::SHChangeNotify(i, i, i, i) v (0x08000000, 0, 0, 0)'
!macroend
