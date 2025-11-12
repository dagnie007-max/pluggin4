#!/bin/bash

# Script for å generere enkle placeholder ikoner
# Dette krever ImageMagick installert

if ! command -v convert &> /dev/null; then
    echo "ImageMagick er ikke installert."
    echo "Installer det med: sudo apt-get install imagemagick"
    echo ""
    echo "Alternativt, konverter icon.svg manuelt til PNG ved hjelp av:"
    echo "- Online verktøy: https://cloudconvert.com/svg-to-png"
    echo "- Eller last ned ikoner fra https://www.flaticon.com"
    exit 1
fi

# Lag enkle placeholder ikoner
convert -size 16x16 xc:none -fill "#667eea" -draw "circle 8,8 8,0" icons/icon16.png
convert -size 48x48 xc:none -fill "#667eea" -draw "circle 24,24 24,0" icons/icon48.png
convert -size 128x128 xc:none -fill "#667eea" -draw "circle 64,64 64,0" icons/icon128.png

echo "Placeholder ikoner opprettet!"
echo "For bedre ikoner, bruk icon.svg og konverter den til PNG."
