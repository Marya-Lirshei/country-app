import { useEffect, useState, useCallback, useMemo } from 'react';
import { TCountryListItem } from '@/types/types';
import { useLanguage } from '@/context/LanguageContext';
import CountriesList from '@/components/countries-list';
import HowItWorksSlider from '@/components/how-it-works-slider';
import { COUNTRIES_PER_PAGE } from '@/constants/COUNTRIES_PER_PAGE';
import { SEARCH_DEBOUNCE_MS } from '@/constants/TIMEOUTS';

type THomePageProps = {
  countriesEn: TCountryListItem[];
  countriesRu: TCountryListItem[];
  hasError?: boolean;
};

export default function HomePage({ countriesEn, countriesRu, hasError }: THomePageProps) {
  const { language } = useLanguage();

  const countries = language === 'ru' ? countriesRu : countriesEn;
  const isLoading = countries.length === 0 && !hasError;

  const [displayedCount, setDisplayedCount] = useState(12);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
      setDisplayedCount(COUNTRIES_PER_PAGE);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredCountries = useMemo(() => {
    if (!debouncedSearchQuery.trim()) {
      return countries;
    }

    const query = debouncedSearchQuery.toLowerCase().trim();
    return countries.filter(
      (country) =>
        country.country.toLowerCase().includes(query) || country.iso.toLowerCase().includes(query)
    );
  }, [countries, debouncedSearchQuery]);

  const countriesToDisplay = useMemo(() => {
    return filteredCountries.slice(0, displayedCount);
  }, [filteredCountries, displayedCount]);

  const isShowingAll = useMemo(() => {
    return (
      displayedCount >= filteredCountries.length && filteredCountries.length > COUNTRIES_PER_PAGE
    );
  }, [displayedCount, filteredCountries.length]);

  const showToggleButton = useMemo(() => {
    return filteredCountries.length > COUNTRIES_PER_PAGE;
  }, [filteredCountries.length]);

  const hasNoSearchResults = useMemo(() => {
    return debouncedSearchQuery.trim() !== '' && filteredCountries.length === 0;
  }, [debouncedSearchQuery, filteredCountries.length]);

  const handleShowMore = useCallback(() => {
    setDisplayedCount((prev) =>
      prev >= filteredCountries.length ? COUNTRIES_PER_PAGE : filteredCountries.length
    );
  }, [filteredCountries.length]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  return (
    <>
      <CountriesList
        displayedCountries={countriesToDisplay}
        showToggleButton={showToggleButton}
        isShowingAll={isShowingAll}
        hasNoSearchResults={hasNoSearchResults}
        isLoading={isLoading}
        hasError={hasError}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onShowMore={handleShowMore}
      />
      <HowItWorksSlider />
    </>
  );
}
