import { SearchIcon } from './brand';

export function SearchForm({ defaultValue = '', autoFocus = false, placeholder = 'Search writing…', large = false }: { defaultValue?: string; autoFocus?: boolean; placeholder?: string; large?: boolean }) {
  return (
    <form action="/search" method="get" role="search" className={`search-field${large ? ' search-field--lg' : ''}`}>
      <SearchIcon size={17} />
      <input type="search" name="q" defaultValue={defaultValue} placeholder={placeholder} aria-label="Search" autoFocus={autoFocus} />
    </form>
  );
}
