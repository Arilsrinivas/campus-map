'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Clock, MapPin } from 'lucide-react';
import { searchDestinations, getRecentSearches, getDestinationById } from '@/lib/search';
import { Destination } from '@/data/destinations';

interface SearchBarProps {
  onSelectDestination: (destination: Destination) => void;
}

const typeIcons: Record<string, string> = {
  classroom: '📚',
  lab: '🔬',
  office: '🏢',
  facility: '🏛️',
};

export default function SearchBar({ onSelectDestination }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Destination[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setRecentIds(getRecentSearches());
  }, []);

  useEffect(() => {
    if (query.trim().length > 0) {
      const searchResults = searchDestinations(query);
      setResults(searchResults.map((r) => r.item));
      setShowDropdown(true);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (dest: Destination) => {
    setQuery('');
    setShowDropdown(false);
    onSelectDestination(dest);
  };

  const recentDestinations = recentIds
    .map((id) => getDestinationById(id))
    .filter((d): d is Destination => d !== undefined);

  const showRecent = showDropdown && query.trim().length === 0 && recentDestinations.length > 0;
  const showResults = showDropdown && results.length > 0 && query.trim().length > 0;

  return (
    <div
      ref={wrapperRef}
      id="search-bar-wrapper"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 560,
        margin: '0 auto',
      }}
    >
      <div
        className="glass"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 18px',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          transition: 'box-shadow 0.2s ease',
        }}
      >
        <Search size={20} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          ref={inputRef}
          id="search-input"
          type="text"
          placeholder="Where do you want to go?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowDropdown(true)}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontSize: 16,
            fontWeight: 500,
            color: 'var(--text-primary)',
            fontFamily: 'inherit',
          }}
        />
        {query && (
          <button
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: 'var(--surface-hover)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {(showResults || showRecent) && (
        <div
          className="glass animate-float-in"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            right: 0,
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-xl)',
            maxHeight: 360,
            overflowY: 'auto',
            zIndex: 50,
          }}
        >
          {showRecent && (
            <div style={{ padding: '12px 16px 8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                <Clock size={14} style={{ color: 'var(--text-muted)' }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Recent
                </span>
              </div>
              {recentDestinations.map((dest) => (
                <SearchResultItem key={dest.id} dest={dest} onClick={() => handleSelect(dest)} />
              ))}
            </div>
          )}
          {showResults && results.map((dest) => (
            <SearchResultItem key={dest.id} dest={dest} onClick={() => handleSelect(dest)} />
          ))}
        </div>
      )}
    </div>
  );
}

function SearchResultItem({ dest, onClick }: { dest: Destination; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: '100%',
        padding: '12px 16px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'background 0.15s ease',
        borderRadius: 'var(--radius-sm)',
        fontFamily: 'inherit',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--surface-hover)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
    >
      <span style={{ fontSize: 20 }}>{typeIcons[dest.type] || '📍'}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {dest.name}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
          <MapPin size={10} />
          {dest.building} • {dest.floor === 0 ? 'Ground Floor' : `Floor ${dest.floor}`}
        </div>
      </div>
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          padding: '3px 8px',
          borderRadius: 'var(--radius-full)',
          background: 'var(--surface-hover)',
          color: 'var(--text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}
      >
        {dest.type}
      </span>
    </button>
  );
}
