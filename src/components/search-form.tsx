import Form from "next/form";

interface SearchFormProps {
  action: string;
  defaultValue: string;
  label: string;
}

export function SearchForm({ action, defaultValue, label }: SearchFormProps) {
  return (
    <Form action={action} role="search" className="flex gap-2">
      <label htmlFor="search" className="sr-only">
        {label}
      </label>
      <input
        id="search"
        name="name"
        type="search"
        defaultValue={defaultValue}
        placeholder={label}
        className="w-full rounded-md border border-line bg-panel px-4 py-2 text-gray-100 placeholder:text-muted focus:border-portal focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-md bg-portal px-4 py-2 font-medium text-ink hover:bg-portal-dark hover:text-gray-100"
      >
        Search
      </button>
    </Form>
  );
}
