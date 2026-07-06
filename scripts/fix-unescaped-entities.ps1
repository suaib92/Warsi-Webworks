# PowerShell script to fix react/no-unescaped-entities in TSX files
# Replaces ' with &apos; and " with &quot; only in JSX text content
# Processes the entire file character by character, tracking JSX context across lines.
# Uses .NET for PS 5.1 compatibility.

param(
    [Parameter(Mandatory=$true)]
    [string]$FilePath
)

# Use .NET for PS 5.1 compatibility (no -Raw, no -Encoding utf8)
$bytes = [System.IO.File]::ReadAllBytes($FilePath)
$content = [System.Text.Encoding]::UTF8.GetString($bytes)

$modified = $false
$result = ""

$inJSXText = $false
$inJSXExpr = 0      # depth of nested { }
$inAttrValue = $false  # track attribute values after =
$attrQuote = $null     # ' or " for attr value

for ($i = 0; $i -lt $content.Length; $i++) {
    $ch = $content[$i]
    
    # Handle attribute values
    if ($inAttrValue) {
        $result += $ch
        if ($ch -eq $attrQuote) {
            $inAttrValue = $false
            $attrQuote = $null
        }
        continue
    }
    
    # Handle JSX expression blocks
    if ($ch -eq '{' -and $inJSXText) {
        $inJSXExpr++
        $result += $ch
        continue
    }
    
    if ($ch -eq '}' -and $inJSXExpr -gt 0) {
        $inJSXExpr--
        $result += $ch
        continue
    }
    
    if ($inJSXExpr -gt 0) {
        $result += $ch
        continue
    }
    
    # Detect start of attribute value
    if ($ch -eq '=' -and $inJSXText) {
        # Peek forward to see if next non-whitespace is quote
        $nextNonWS = $null
        for ($k = $i + 1; $k -lt $content.Length; $k++) {
            if ($content[$k] -ne ' ') {
                $nextNonWS = $content[$k]
                break
            }
        }
        if ($nextNonWS -eq "'" -or $nextNonWS -eq '"') {
            $inAttrValue = $true
            $attrQuote = $nextNonWS
        }
        $result += $ch
        continue
    }
    
    # Track JSX text context
    if ($ch -eq '>') {
        if (-not $inJSXText) {
            $inJSXText = $true
        }
        $result += $ch
        continue
    }
    
    if ($ch -eq '<') {
        if ($inJSXText) {
            $inJSXText = $false
        }
        $result += $ch
        continue
    }
    
    # In JSX text content and not in expression/attribute
    if ($inJSXText -and $inJSXExpr -eq 0 -and -not $inAttrValue) {
        if ($ch -eq "'") {
            $result += "&apos;"
            $modified = $true
        } elseif ($ch -eq '"') {
            $result += "&quot;"
            $modified = $true
        } else {
            $result += $ch
        }
    } else {
        $result += $ch
    }
}

if ($modified) {
    [System.IO.File]::WriteAllText($FilePath, $result, [System.Text.Encoding]::UTF8)
    Write-Host "Fixed: $FilePath"
} else {
    Write-Host "No changes needed: $FilePath"
}
