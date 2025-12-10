import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="center w-full h-20 p-10 my-10 sticky top-10 bg-bg-dark/90 shadow-highlight rounded-xl z-100">
      <div className="center w-full">
        <div>
          <Image
            src={"/"}
            alt="Logo"
            width={50}
            height={50}
            loading="lazy"
            className="image"
          />
        </div>
        <nav className="flex w-full justify-end gap-10">
          <Link href={"#projects"} className="link">
            Проекты
          </Link>
          <Link href={"#skills"} className="link">
            Навыки
          </Link>
          <Link href={"#experience"} className="link">
            Опыт
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
