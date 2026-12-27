const Button = ({ name, isBeam = false, containerClass = '', onClick, href }) => {
    const Tag = href ? 'a' : 'button';
    return (
      <Tag {...(href ? { href } : { type: 'button', onClick })} className={`btn ${containerClass}`}>
        {isBeam && (
          <span className="relative flex h-3 w-3" aria-hidden="true">
            <span className="btn-ping"></span>
            <span className="btn-ping_dot"></span>
          </span>
        )}
        {name}
      </Tag>
    );
  };

  export default Button;
