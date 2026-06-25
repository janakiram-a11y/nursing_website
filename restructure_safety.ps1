try {
    $files = @("d:\asramweb\src\locales\en.json")
    $utf8NoBOM = New-Object System.Text.UTF8Encoding($false)

    foreach ($path in $files) {
        Write-Host "Processing $path..."
        
        # 1. Read file
        $bytes = [System.IO.File]::ReadAllBytes($path)
        $text = [System.Text.Encoding]::UTF8.GetString($bytes)

        # 2. Parse
        $json = $text | ConvertFrom-Json
        
        # 3. Restructure
        # Check if 'cards' already exists to avoid double nesting
        if ($json.campusLifePage.safety.cards) {
            Write-Host "Cards object already exists in $path. Skipping."
            continue
        }

        $safety = $json.campusLifePage.safety
        
        # Create new cards object
        $cards = @{}
        
        # Move objects if they exist
        if ($safety.ragging) { $cards["ragging"] = $safety.ragging; $safety.PSObject.Properties.Remove("ragging") }
        if ($safety.conduct) { $cards["conduct"] = $safety.conduct; $safety.PSObject.Properties.Remove("conduct") }
        if ($safety.security) { $cards["security"] = $safety.security; $safety.PSObject.Properties.Remove("security") }
        if ($safety.environment) { $cards["environment"] = $safety.environment; $safety.PSObject.Properties.Remove("environment") }
        
        # Add cards to safety
        $safety | Add-Member -NotePropertyName "cards" -NotePropertyValue $cards

        # 4. Save
        $finalText = $json | ConvertTo-Json -Depth 100
        [System.IO.File]::WriteAllText($path, $finalText, $utf8NoBOM)
        Write-Host "Successfully restructured $path"
    }
} catch {
    Write-Host "Error: $($_.Exception.Message)"
}
