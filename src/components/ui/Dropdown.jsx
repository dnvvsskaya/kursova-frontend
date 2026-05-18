import { Fragment } from 'react';
import { Listbox, Transition } from '@headlessui/react';

export default function Dropdown({ value, onChange, options = [], placeholder = 'Виберіть...' }) {
  const selected = options.find((opt) => opt.value === value);

  return (
    <Listbox value={value} onChange={onChange}>
      <div className="relative">
        <Listbox.Button
          className="relative w-full cursor-pointer py-2 pl-3 pr-10 text-left focus:outline-none"
          style={{
            backgroundColor: 'var(--raised)',
            border: '1px solid var(--border-ghost)',
            color: 'var(--text-secondary)',
            borderRadius: 'var(--radius-btn)',
            transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)';
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--accent-focus)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-ghost)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <span
            className="block truncate"
            style={{
              color: selected ? 'var(--text-secondary)' : 'var(--text-disabled)',
            }}
          >
            {selected ? selected.label : placeholder}
          </span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <svg
              className="h-5 w-5"
              style={{ color: 'var(--text-secondary)' }}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        </Listbox.Button>

        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options
            className="absolute z-50 mt-1 max-h-60 w-full overflow-auto py-1 focus:outline-none"
            style={{
              backgroundColor: 'var(--raised)',
              border: '1px solid var(--border-ghost)',
              borderRadius: 'var(--radius-btn)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            }}
          >
            {options.map((option) => (
              <Listbox.Option key={option.value} value={option.value} as={Fragment}>
                {({ active, selected }) => (
                  <li
                    className="relative cursor-pointer select-none py-2 pl-3 pr-4 list-none"
                    style={{
                      backgroundColor: active ? 'var(--accent)' : 'transparent',
                      color: active
                        ? '#ffffff'
                        : selected
                        ? 'var(--text-primary)'
                        : 'var(--text-secondary)',
                    }}
                  >
                    <span className={`block truncate ${selected ? 'font-semibold' : 'font-normal'}`}>
                      {option.label}
                    </span>
                  </li>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
}