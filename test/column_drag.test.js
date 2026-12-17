import { describe, it, expect } from 'vitest';
import { columnDropTarget, columnDropIndex } from '../src/lib/column_drag.js';

const headers = ['a', 'b', 'c', 'd'].map((field, i) => ({ field, left: i * 100, right: (i + 1) * 100 }));

describe('columnDropTarget', () => {
  it('marks the edge between the two columns it would land between', () => {
    expect(columnDropTarget(headers, 'a', 260)).toEqual({ field: 'd', side: 'before', x: 300 });
    expect(columnDropTarget(headers, 'd', 120)).toEqual({ field: 'b', side: 'before', x: 100 });
  });

  it('goes to either end', () => {
    expect(columnDropTarget(headers, 'c', -50)).toEqual({ field: 'a', side: 'before', x: 0 });
    expect(columnDropTarget(headers, 'a', 900)).toEqual({ field: 'd', side: 'after', x: 400 });
  });

  it('is null where the column would stay put', () => {
    for (const x of [60, 110, 150, 199, 240]) expect(columnDropTarget(headers, 'b', x)).toBeNull();
    expect(columnDropTarget(headers, 'zzz', 10)).toBeNull();
  });
});

describe('columnDropIndex', () => {
  const move = (fields, field, target) => {
    const rest = fields.filter((f) => f !== field);
    rest.splice(columnDropIndex(fields.map((f) => ({ field: f })), field, target), 0, field);
    return rest.join('');
  };

  it('lands next to the target in either direction', () => {
    expect(move([...'abcd'], 'a', { field: 'd', side: 'before' })).toBe('bcad');
    expect(move([...'abcd'], 'd', { field: 'b', side: 'before' })).toBe('adbc');
    expect(move([...'abcd'], 'a', { field: 'd', side: 'after' })).toBe('bcda');
  });

  it('is not thrown off by hidden columns in between', () => {
    expect(move([...'aXYbcd'], 'd', { field: 'b', side: 'before' })).toBe('aXYdbc');
    expect(move([...'aXbYcd'], 'a', { field: 'c', side: 'before' })).toBe('XbYacd');
  });
});
