// Figure records are attached to a chapter, outside its sequence of source text blocks.
import assert from 'node:assert/strict';

const digest = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const text = value => typeof value === 'string' && value.trim() && value.isWellFormed();
const integer = value => Number.isSafeInteger(value) && value >= 0;
const id = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,119}$/.test(value);
const licences = new Set(['Public Domain', 'CC0-1.0', 'CC BY 4.0', 'CC BY-SA 4.0', 'CC BY-NC-SA 4.0']);

function httpsUrl(value) {
  if (!text(value)) return false;
  const url = URL.parse(value);
  return url?.protocol === 'https:' && !url.username && !url.password;
}
function fields(obj, allowed) {
  assert(obj && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).every(k => allowed.includes(k)), '图表包含未登记的字段');
}

export function validateFigures(meta, chapter) {
  if (!Object.hasOwn(chapter, 'figures')) return;
  assert(Array.isArray(chapter.figures) && chapter.figures.length > 0, '图表登记须为非空数组');
  assert(id(meta.workId) && id(meta.editionId), '图表须绑定作品及版本');
  const seen = new Set();
  for (const figure of chapter.figures) {
    fields(figure, ['id','kind','title','caption','anchor','witness','image','omission']);
    assert(id(figure.id) && !seen.has(figure.id), '图表编号重复或无效');
    seen.add(figure.id);
    assert(['illustration','table'].includes(figure.kind) && text(figure.title) &&
      typeof figure.caption === 'string' && figure.caption.isWellFormed(), '图题或图注无效');
    const a = figure.anchor, w = figure.witness;
    fields(a, ['blockIndex','field','startUtf16','quote']);
    const block = chapter.blocks[a.blockIndex];
    assert(integer(a.blockIndex) && block && ['main','note'].includes(a.field) && integer(a.startUtf16) &&
      text(a.quote) && block[a.field]?.startsWith(a.quote, a.startUtf16), '图表正文锚点不符');
    fields(w, ['edition','sourceUrl','documentSha256','volume','leaf','side','page']);
    assert(text(w.edition) && httpsUrl(w.sourceUrl) && digest(w.documentSha256) && text(w.volume) &&
      integer(w.leaf) && w.leaf > 0 && ['a','b'].includes(w.side) &&
      integer(w.page) && w.page > 0, '影印底本或卷叶面、页码缺失');
    if (figure.image === null) {
      assert(text(figure.omission), '缺图须说明原因');
      continue;
    }
    assert(!Object.hasOwn(figure,'omission'), '已收图像同时标为缺图');
    const asset = figure.image;
    fields(asset, ['sha256','licence','credit','rightsUrl','approved']);
    // Normalize this source's attested spelling for the decision only. Keep its exact
    // declaration, credit and evidence URL in JSON and in the distributed exports.
    const licence = asset.licence === 'Public domain' ? 'Public Domain' : asset.licence;
    assert(asset.approved === true && digest(asset.sha256) && licences.has(licence) &&
      text(asset.credit) && httpsUrl(asset.rightsUrl), '图像尚未取得明确分发依据');
    assert(asset.licence !== 'CC BY-NC-SA 4.0' || meta.attribution?.licence === asset.licence,
      '非商业图像不可进入开放版本');
  }
}
