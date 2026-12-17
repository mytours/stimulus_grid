// Where a dragged column header would land. Pure, so the line shown while
// dragging and the move made on drop always agree.

// headers: the columns it can land among, left to right, including itself:
// [{ field, left, right }]. Returns { field, side: 'before' | 'after', x }, the
// neighbour it lands next to and the edge to mark, or null when dropping here
// leaves it where it is.
export function columnDropTarget(headers, field, cursorX) {
  const from = headers.findIndex((h) => h.field === field);
  if (from < 0) return null;
  const slot = headers.filter((h) => cursorX >= h.left + (h.right - h.left) / 2).length;
  if (slot === from || slot === from + 1) return null;
  const next = headers[slot];
  if (next) return { field: next.field, side: 'before', x: next.left };
  const last = headers[headers.length - 1];
  return { field: last.field, side: 'after', x: last.right };
}

// The index moveColumn needs (counted with the column already taken out) for a
// target, in the full list of columns, which can include hidden ones.
export function columnDropIndex(columnDefs, field, target) {
  const rest = columnDefs.filter((c) => c.field !== field);
  const at = rest.findIndex((c) => c.field === target.field);
  return target.side === 'after' ? at + 1 : at;
}
