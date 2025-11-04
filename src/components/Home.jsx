import Hero from "./Hero";
import { useLoaderData } from "react-router";
import PlantTips from "./PlantTps/PlantTips";
import Plants from "./Plants/Plants";
import Experts from "./Experts/Experts";
import { AuthContext } from "../Provider/AuthContext";

const Home = () => {
  const allData = useLoaderData();
  const cardPlants = allData.slice(0, 8);
  const plantTips = allData.slice(12, 15);
  const experts = allData.slice(15, 20);
  // console.log(plantTips);
  return (
    <div className="w-11/12 mx-auto">
      <Hero></Hero>
      <Plants cardPlants={cardPlants}></Plants>
      <PlantTips plantTips={plantTips}></PlantTips>
      <Experts experts={experts}></Experts>
      <section className="p-7">
        <h2 className="text-5xl text-primary font-bold text-center mt-20 mb-16">
          Why Your Home Deserves a Plant
        </h2>
        <div className="flex items-center gap-8">
          <div className="flex-1">
            <img
              className="rounded-xl"
              src={
                "https://i.ibb.co.com/FLT9dLyG/luisa-brimble-1-KYpr-L0-Kev-E-unsplash.jpg"
              }
              alt=""
            />
          </div>
          <div className="flex-1">
            <h2 className="text-3xl text-pink-600 font-bold mb-5">
              Key Benefits
            </h2>
            <div>
              <ul>
                <li className="list-disc">
                  <div className="mr-5 mb-2">
                    <h3 className="text-xl font-medium text-pink-500">
                      Purify the Air
                    </h3>
                    <p className="text-pink-500">
                      Indoor plants absorb toxins like formaldehyde and carbon
                      dioxide, improving air quality.
                    </p>
                  </div>
                </li>
                <li className="list-disc">
                  <div className="mr-5 mb-2">
                    <h3 className="text-xl font-medium text-pink-500">
                      Boost Your Mood
                    </h3>
                    <p className="text-pink-500">
                      Green surroundings reduce anxiety and increase happiness
                      and productivity.
                    </p>
                  </div>
                </li>
                <li className="list-disc">
                  <div className="mr-5 mb-2">
                    <h3 className="text-xl font-medium text-pink-500">
                      Enhance Sleep
                    </h3>
                    <p className="text-pink-500">
                      Add natural elegance and color to your home decor.
                    </p>
                  </div>
                </li>
                <li className="list-disc">
                  <div className="mr-5 mb-2">
                    <h3 className="text-xl font-medium text-pink-500">
                      Regulate Humidity
                    </h3>
                    <p className="text-pink-500">
                      Plants naturally balance moisture, making your rooms feel
                      fresher.
                    </p>
                  </div>
                </li>
                <li className="list-disc">
                  <div className="mr-5 mb-2">
                    <h3 className="text-xl font-medium text-pink-500">
                      Connect With Nature
                    </h3>
                    <p className="text-pink-500">
                      Caring for plants builds mindfulness and emotional
                      well-being.
                    </p>
                  </div>
                </li>
              </ul>
              <div className=" mt-10">
                <h2 className="text-xl font-bold text-pink-500">
                  Did You Know?
                </h2>
                <p className="text-pink-500">
                  NASA studies show that indoor plants can remove up to 87% of toxins from the air within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
