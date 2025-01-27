"use client";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Image from "next/image";

const reviews = [
  {
    description:
      "Working with the Gro Shopify team has been a game-changer for our business. They helped us increase our conversion rate by 2.5x through a complete redesign and optimization of our platform. Their attention to detail and ability to adapt to our needs has been second to none. The final result is a user-friendly, fast, and efficient system that exceeded our expectations.",
    clientImage: "/Images/Profile.png",
    clientName: "James Thompson",
    clientRole: "Founder",
  },
  {
    description:
      "Gro Shopify completely revamped our website, reducing load time from 6 seconds to just 1.5 seconds. This speed improvement has resulted in better user retention and engagement, which ultimately helped boost our sales. The team’s commitment to quality and performance was evident throughout the project, and the results speak for themselves.",
    clientImage: "/Images/Profile.png",
    clientName: "Rachel Williams",
    clientRole: "Marketing Director",
  },
  {
    description:
      "Gro Shopify’s work was nothing short of exceptional. Their deep expertise in web development and seamless project management led to a complete digital transformation. With their help, we integrated advanced features, and the overall usability of our website has drastically improved. Their team provided continuous support and strategic advice, enabling us to scale faster.",
    clientImage: "/Images/Profile.png",
    clientName: "Alex Carter",
    clientRole: "CTO",
  },
  {
    description:
      "The team at Gro Shopify delivered exactly what we needed. They quickly transformed our initial idea into a fully functional, high-performing website. Thanks to their expertise, we can now offer a seamless customer experience, and our platform’s scalability has improved significantly. They were efficient, professional, and highly responsive throughout.",
    clientImage: "/Images/Profile.png",
    clientName: "Linda Zhang",
    clientRole: "Co-Founder",
  },
  {
    description:
      "We’ve worked with Gro Shopify on multiple projects, and their expertise continues to impress us. They’ve played a crucial role in optimizing our digital presence, which has had a direct impact on our revenue. From initial concept to final launch, Gro Shopify's team delivered exceptional quality, making them an indispensable partner in our growth journey.",
    clientImage: "/Images/Profile.png",
    clientName: "Marcus Wright",
    clientRole: "CEO",
  },
];

interface Review {
  description: string;
  clientName: string;
  clientRole: string;
  clientImage: string;
}

interface TestimonialSectionProps {
  reviewsLatest?: Review[];
}

export const TestimonialSection = ({
  reviewsLatest = reviews,
}: TestimonialSectionProps) => {
  return (
    <section
      className="why-choose w-full pb-20 pt-28 text-black bg-gray-100 md:pl-20"
      id="testimonials"
    >
      <div className="w-full h-full px-2">
        <h2 className="md:text-5xl text-3xl font-semibold text-center">
          What Our Customers Say
        </h2>
        <div>
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            spaceBetween={20}
            slidesPerView={2.5}
            navigation
            autoplay
            breakpoints={{
              320: {
                slidesPerView: 1,
              },
              640: {
                slidesPerView: 1.5,
              },
              768: {
                slidesPerView: 2.5,
              },
              1024: {
                slidesPerView: 3.5,
              },
            }}
          >
            {reviewsLatest.map((item, index) => (
              <SwiperSlide
                key={index}
                className="mt-12 !h-auto rounded-xl p-[1px] border border-gray-300 w-full group"
              >
                <div className="flex flex-col items-start justify-between gap-4 p-8 w-full h-full">
                  <div>{`"${item.description}"`}</div>
                  <div className="flex items-center mt-4 gap-4">
                    {item?.clientImage && (
                      <Image
                        src={item.clientImage}
                        alt={item.clientName}
                        height={100}
                        width={100}
                        className="h-12 w-12 rounded-full grayscale group-hover:grayscale-0 transition duration-300"
                      />
                    )}
                    <div>
                      <p className="text-md font-bold">{item.clientName}</p>
                      <p className="text-sm text-gray-500">{item.clientRole}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
