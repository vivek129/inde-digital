from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
assets = root / 'public' / 'brand-assets'
target = assets / 'INDE-brand-kit.zip'
with ZipFile(target, 'w', ZIP_DEFLATED) as archive:
    for item in sorted(assets.iterdir()):
        if item.is_file() and item.suffix != '.zip':
            archive.write(item, 'INDE-brand-kit/' + item.name)
with ZipFile(target) as archive:
    assert archive.testzip() is None
    print(f'Validated brand kit: {len(archive.namelist())} files, {target.stat().st_size:,} bytes')
