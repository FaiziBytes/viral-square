const FooterColumn = ({ title, links }) => (
  <div className="flex flex-col gap-2">
    <h3 className="font-semibold text-[#12A4C8]">{title}</h3>
    {links.map((link, i) => (
      <p key={i} className="text-white hover:underline cursor-pointer">
        {link}
      </p>
    ))}
  </div>
);

export default FooterColumn;
