import Image from "next/image";
import Link from "next/link";
import logo from "../../public/logo.png";

function Logo() {
  return (
    <Link href="/" className="z-10 flex items-center gap-4">
      {/* <Image
        height="60"
        width="60"
        alt="The Wild Oasis logo"
        src="/logo.png"
        loading="eager"
      /> */}
      <Image
        height="60"
        width="60"
        src={logo}
        alt="The Wild Oasis logo"
        loading="eager"
        quality={70}
      />
      <span className="text-primary-100 text-xl font-semibold">
        The Wild Oasis
      </span>
    </Link>
  );
}

export default Logo;
