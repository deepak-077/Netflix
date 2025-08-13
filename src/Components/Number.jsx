function FancyText({ text,className="" }) {
  return (
    <span
      className={`w-[62px] h-[100px] relative text-center  font-bold leading-none text-[4rem] xl:text-[6.25rem] lg:text-[5rem] text-gray-700 ${className}`}
      style={{
        WebkitTextStroke: '0.25rem white',
        textShadow: '0 0 1.5rem rgba(0, 0, 0, 0.5)',
        height: '1em',
      }}
    >
      {/* ::before equivalent */}
      <span
        className="absolute top-0 left-0 w-full h-full"
        aria-hidden="true"
        style={{
          WebkitTextFillColor: 'black',
          WebkitTextStroke: 0,
          content: `"${text}"`,
        }}
      >
        {text}
      </span>
      {text}
    </span>
  );
}

export default FancyText;