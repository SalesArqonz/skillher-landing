/** Label, input and its error message, linked for assistive technology. */
export default function Field({ id, label, error, ...inputProps }) {
  return (
    <div>
      <label htmlFor={id} className="block font-bold">
        {label}
      </label>
      <input
        id={id}
        name={id}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 block h-14 w-full rounded-xl border-2 border-[#7a86a8] bg-white px-4 text-lg text-ink placeholder:text-[#66708f] read-only:bg-[#eef1f8] focus:border-royal focus:outline-3 focus:outline-offset-0 focus:outline-sky/50 aria-invalid:border-[#b8003f]"
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 font-medium text-[#b8003f]">
          {error}
        </p>
      )}
    </div>
  )
}
