// Phone frame. With `name`, renders a chat header + message input around the children.
export default function Phone({ name, sub, tint = '#7150DB', children }) {
  return (
    <div className="phone">
      <div className="phone-notch" />
      {name ? (
        <>
          <div className="phone-head">
            <div className="phone-avatar" style={{ background: tint }}>{name[0]}</div>
            <div>
              <div className="phone-name">{name}</div>
              <div className="phone-sub"><span className="dot" /> {sub}</div>
            </div>
          </div>
          <div className="phone-body">{children}</div>
          <div className="phone-input">Type a message…<span className="send">➤</span></div>
        </>
      ) : children}
    </div>
  )
}

export const In = ({ children }) => <div className="bubble in">{children}</div>
export const Out = ({ children }) => <div className="bubble out">{children}</div>
