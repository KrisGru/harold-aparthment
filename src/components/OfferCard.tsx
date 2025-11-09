export type OfferCardProps = {
  href: string;
  videoSrc: string;
  title: string;
  duration: string;
  price: string;
  buttonText: string;
  containerClassName?: string;
};

export const OfferCard = (props: OfferCardProps) => {
  return (
    <a
      href={props.href}
      className={`box-border caret-transparent block underline ${props.containerClassName || ""}`}
    >
      <div className="relative text-white box-border caret-transparent h-[216px] w-[216px] overflow-hidden md:h-[360px] md:w-[360px]">
        <div className="absolute box-border caret-transparent inset-0">
          <video
            muted="muted"
            playsinline="playsinline"
            loop="loop"
            className="box-border caret-transparent h-full max-w-full object-cover w-full"
          >
            <source
              src={props.videoSrc}
              type="video/mp4"
              className="text-black text-base box-border caret-transparent leading-[normal] font-times_new_roman"
            />
          </video>
          <div className="absolute items-center bg-stone-500/30 box-border caret-transparent flex flex-col justify-center inset-0"></div>
        </div>
        <div className="absolute box-border caret-transparent inset-0">
          <div className="items-center box-border caret-transparent flex flex-col h-full justify-between w-full p-3 md:p-6">
            <div className="box-border caret-transparent">
              <div className="box-border caret-transparent flex-col text-center">
                <div className="box-border caret-transparent inline-flex flex-col mx-auto">
                  <h4 className="text-base font-light box-border caret-transparent tracking-[1px] leading-4 mx-auto font-lato md:text-2xl md:leading-6">
                    {props.title}
                  </h4>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent mt-[15px]">
              <div className="box-border caret-transparent flex flex-col">
                <div className="box-border caret-transparent">
                  <div className="text-[11px] font-light items-center box-border caret-transparent flex justify-center leading-[11px] text-center font-lato">
                    <div className="box-border caret-transparent">
                      <span className="box-border caret-transparent">
                        {props.duration},{" "}
                      </span>
                    </div>
                    <div className="box-border caret-transparent ml-[7.5px]">
                      <span className="box-border caret-transparent">
                        {props.price}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="box-border caret-transparent mt-[15px]">
                  <div className="items-center box-border caret-transparent flex">
                    <div className="box-border caret-transparent">
                      <div className="text-[11px] font-light items-center bg-stone-400 box-border caret-transparent inline-flex tracking-[1.1px] leading-[11px] px-[15.4px] py-[11px] rounded-[30px] font-lato md:text-[13px] md:leading-[13px] md:px-[18.2px] md:py-[13px] hover:bg-stone-500">
                        <span className="text-[11px] items-center box-border caret-transparent flex leading-[11px] md:text-[13px] md:leading-[13px]">
                          <span className="text-[11px] box-border caret-transparent block leading-[11px] md:text-[13px] md:leading-[13px]">
                            {props.buttonText}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};
