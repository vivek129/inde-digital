from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
output = root.parent / 'deliverables'
output.mkdir(exist_ok=True)
target = output / 'INDE-DIGITAL-Website-and-Brand-Source.zip'
excluded = {'node_modules', '.next', '.prerender', '.git', 'qa'}
with ZipFile(target, 'w', ZIP_DEFLATED) as archive:
    for item in root.rglob('*'):
        relative = item.relative_to(root)
        if item.is_file() and not excluded.intersection(relative.parts) and item.suffix != '.zip' and item.name != '.env':
            archive.write(item, 'inde-digital/' + relative.as_posix())
with ZipFile(target) as archive:
    assert archive.testzip() is None
    print(f'Validated source archive: {len(archive.namelist())} files, {target.stat().st_size:,} bytes')
