import { SearchIcon } from './brand';

export function SearchForm({ defaultValue = '', autoFocus = false, placeholder = 'Search writing…' }: { defaultValue?: string; autoFocus?: boolean; placeholder?: string }) {
  return (
    <form action="/search" method="get" role="search" className="search-field">
      <SearchIcon size={17} />
      <input type="search" name="q" defaultValue={defaultValue} placeholder={placeholder} aria-label="Search" autoFocus={autoFocus} />
    </form>
  );
}
