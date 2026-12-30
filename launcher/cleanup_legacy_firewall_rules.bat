@echo off
setlocal

echo Run this file as Administrator.
echo Removing legacy server firewall rules if present...
netsh advfirewall firewall delete rule name="villains LAN server (tw 261001) - server TCP"
netsh advfirewall firewall delete rule name="villains LAN server (tw 261001) - party UDP"
netsh advfirewall firewall delete rule name="villains LAN server (tw 261001) - PvP UDP"
netsh advfirewall firewall delete rule name="villains-lan-server-tw261001-tcp"
netsh advfirewall firewall delete rule name="villains-lan-server-tw261001-udp"
netsh advfirewall firewall delete rule name="villains-lan-server-tw261001-pvp"

echo Removing legacy client firewall rules if present...
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - NGClient.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - NGClient64.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher BlackCall.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher BlackCall64.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher BlackCipher.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher BlackCipher64.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher BlackXchg.aes - outbound blocked while a launcher-started game runs"
netsh advfirewall firewall delete rule name="villains NGS leak block (tw 261001) - BlackCipher NGService.exe - outbound blocked while a launcher-started game runs"

echo Cleanup finished. Netsh reports whether each rule was deleted or was not found.
echo Press any key to close this window...
pause >nul
