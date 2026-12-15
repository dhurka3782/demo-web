"""Conversational Tamil voice-over per scene via edge-tts. usage: python gen-vo.py [voice]
Each line has a max length (scene length); if the take is longer it is re-generated faster until it fits."""
import asyncio, subprocess, sys, edge_tts
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'ta-IN-ValluvarNeural'
# key: (text, max seconds)
LINES = {
 'qrinst-0': ('Menu விலை மாறிடுச்சா? Reprint வேணாம்பா!', 3.4),
 'qrinst-1': ('அதே QR தான். Phone-ல மாத்துங்க, போதும்!', 3.4),
 'qrinst-2': ('ஒரு தடவை print. எப்பவும் edit!', 3.0),
 'qrinst-3': ('Free-ஆ QR codes. Scan எத்தனைன்னு dashboard-ல பார்க்கலாம்!', 4.4),
 'qrinst-end': ('QRinst, free-ஆ try பண்ணுங்க. Link bio-ல இருக்கு!', 4.9),
 'faviqo-0': ('Favicon இல்லையா? ஒரு logo போதும்!', 3.4),
 'faviqo-1': ('Upload வேணாம், account வேணாம். Browser-லயே முடியும்!', 4.1),
 'faviqo-2': ('WhatsApp, LinkedIn, X-க்கு share image-உம் ready!', 3.2),
 'faviqo-3': ('Apple, Android, எல்லா icons-உம் ஒரே ZIP-ல ready!', 4.2),
 'faviqo-end': ('Faviqo, free-ஆ try பண்ணி பாருங்க. Link bio-ல இருக்கு!', 4.9),
 'wayvert-0': ('Trip போறீங்களா? ஒரு tab போதும்!', 3.6),
 'wayvert-1': ('Currency, budget, visa. எல்லாமே இங்க!', 3.4),
 'wayvert-2': ('Live rates, AI budget, visa checker. Offline-லயும் ஓடும்!', 4.4),
 'wayvert-end': ('Wayvert, free-ஆ try பண்ணி பாருங்க. Link bio-ல இருக்கு!', 4.9),
}
def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).decode())
async def main():
    for k, (t, mx) in LINES.items():
        p = f'public/vo/{k}.mp3'; rate = 0
        for _ in range(6):
            await edge_tts.Communicate(t, VOICE, rate=f'{rate:+d}%').save(p)
            d = dur(p)
            if d <= mx or rate >= 18: break
            rate = min(18, rate + max(5, int((d / mx - 1) * 100) + 2))
        print(k, f'{d:.2f}s / {mx}s', f'rate {rate:+d}%')
asyncio.run(main())
