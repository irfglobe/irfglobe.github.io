#!/data/data/com.termux/files/usr/bin/bash
# Termux Jumping - IRF Globe - Mirra Guards
pkg update -y && pkg install -y git
cd ~
[ -d irfglobe.github.io ] || git clone https://github.com/irfglobe/irfglobe.github.io.git
cd irfglobe.github.io && git pull
echo "Mirra live: https://irfglobe.github.io/mirra.html"
echo "Mind Family Land Tongue. Do first, ask later, clean tongue."
ls *.html
