import clsx from "clsx";

interface TopbarProps {
  bgColor?: string;
  textColor?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export default function Topbar({
  bgColor,
  textColor,
  address = "Moonshine St. 14/05 Light City",
  phone = "00 (123) 456 78 90",
  email = "sandbox@email.com"
}: TopbarProps) {
  return (
    <div
      className={clsx({
        "fw-bold fs-15 mb-2": true,
        [bgColor || "bg-primary"]: true,
        [textColor || "text-white"]: true
      })}>
      <div className="container py-2 d-md-flex flex-md-row">
        <div className="d-flex flex-row align-items-center">
          <div className="icon text-white fs-22 mt-1 me-2">
            <i className="uil uil-location-pin-alt" />
          </div>

          <address className="mb-0">{address}</address>
        </div>

        <div className="d-flex flex-row align-items-center me-6 ms-auto">
          <div className="icon text-white fs-22 mt-1 me-2">
            <i className="uil uil-phone-volume" />
          </div>

          <p className="mb-0">
            <a href={`tel:${phone.replace(/[\s()]/g, '')}`} className="link-white hover">
              {phone}
            </a>
          </p>
        </div>

        <div className="d-flex flex-row align-items-center">
          <div className="icon text-white fs-22 mt-1 me-2">
            <i className="uil uil-message" />
          </div>

          <p className="mb-0">
            <a href={`mailto:${email}`} className="link-white hover">
              {email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
