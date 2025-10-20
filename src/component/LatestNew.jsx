import Marquee from "react-fast-marquee";

const LatestNew = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="text-base-100 bg-secondary px-3 py-2">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover={true} speed={60}>
        <p className="font-bold">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolore,
          velit ab tenetur necessitatibus rerum praesentium fugiat. Optio
          similique ratione ut alias laborum inventore minima sapiente velit
          molestias veniam, tempore maiores.
        </p>
      </Marquee>
    </div>
  );
};

export default LatestNew;
