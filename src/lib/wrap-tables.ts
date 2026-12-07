// Markdown 本文の <table> を <div class="table-wrap"> で包む。
// 幅の広い仕様表はページを広げず、この枠の中だけで横スクロールさせる(global.css の .content .table-wrap)。
// あわせて、空白・読点・改行を含まない 14 字以内のセル(型番や数値。例: SB-AA02、-55〜+85)に class="token" を付け、
// ハイフンなどの位置で途中から折り返さないようにする(global.css の .content td.token)。
export function wrapTables(html: string): string {
  return html
    .replace(/<table\b/g, '<div class="table-wrap"><table')
    .replace(/<\/table>/g, "</table></div>")
    .replace(/<td>([^<\s、]{1,14})<\/td>/g, '<td class="token">$1</td>');
}
