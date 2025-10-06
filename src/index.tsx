import { Link } from "react-router-dom";

function Index() {
  return (
    <>
      <nav className="flex mb-8 justify-between border-b border-gray-200 p-2 items-center">
        <p className="text-2xl">LOGO</p>
        <ul className="flex gap-4">
          <Link to="/profile">
            <li className="cursor-pointer">Profile</li>
          </Link>
          <Link to="/create">
            <li className="cursor-pointer">Create</li>
          </Link>
        </ul>
      </nav>
      <section>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius,
        assumenda? Asperiores, commodi, veniam dolores, amet debitis dignissimos
        expedita eaque corporis numquam quibusdam illo exercitationem eveniet
        animi fugiat aliquam accusamus excepturi!
      </section>
    </>
  );
}

export default Index;
