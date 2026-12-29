#!/bin/sh
# ---------------------------------------------------------------------------
# Su Panosu servisi — TAMAMEN YEREL. Mac, ag, sunucu gerekmez.
#   uykuya girerken -> ekrani yakala, Amazon ekran koruyucusunun uzerine geri yaz
#   uyanirken       -> panoyu ac (kitap okunuyorsa karisma)
# ---------------------------------------------------------------------------
BAYRAK=/mnt/us/DISABLE_SUPANOSU
D=/mnt/us/supanosu
LOG=$D/ekran.log
PIDF=/tmp/supanosu.pids

kayit() { echo "$(date '+%m-%d %H:%M:%S') $*" >> "$LOG"; }
[ -f "$LOG" ] && [ "$(wc -c < "$LOG")" -gt 60000 ] && rm -f "$LOG"

# Tek kopya kilidi
if [ -f "$PIDF" ]; then
  for p in $(cat "$PIDF" 2>/dev/null); do
    [ -d "/proc/$p" ] && { kayit "zaten calisiyor (pid $p) — cikiyorum"; exit 0; }
  done
fi
echo $$ > "$PIDF"
trap 'rm -f "$PIDF"' EXIT INT TERM
kayit "=== servis basladi (yerel surum) ==="

uyku_izle() {
  while true; do
    lipc-wait-event -s 0 com.lab126.powerd goingToScreenSaver >/dev/null 2>&1
    [ -f "$BAYRAK" ] && { sleep 5; continue; }
    kayit "uykuya geciliyor"
    sh "$D/yakala.sh"          # ekranda pano varsa taze goruntu al
    sleep 2                    # Amazon kendi ekran koruyucusunu cizsin
    sh "$D/goster.sh"          # uzerine panoyu yaz
  done
}

uyanma_izle() {
  while true; do
    lipc-wait-event -s 0 com.lab126.powerd outOfScreenSaver >/dev/null 2>&1
    [ -f "$BAYRAK" ] && { sleep 5; continue; }
    sleep 2
    AKTIF=$(lipc-get-prop com.lab126.appmgrd activeView 2>/dev/null)
    kayit "uyandi | aktif: $AKTIF"
    case "$AKTIF" in
      *reader*|*Reader*|*booklet.reader*) kayit "  kitap okunuyor — karismadim" ;;
      *) sh "$D/ac-pano.sh" ;;
    esac
  done
}

uyku_izle &   echo $! >> "$PIDF"
uyanma_izle & echo $! >> "$PIDF"
wait
