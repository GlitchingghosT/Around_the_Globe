import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Dropdown from './Dropdown';

describe('Dropdown', () => {
  it('renders a labelled native region select', () => {
    const markup = renderToStaticMarkup(
      <Dropdown selectedRegion="" onRegionSelected={() => undefined} />,
    );

    expect(markup).toContain('<label');
    expect(markup).toContain('for="region-filter"');
    expect(markup).toContain('<select');
    expect(markup).toContain('id="region-filter"');
    expect(markup).toContain('Filter by region');
  });
});
