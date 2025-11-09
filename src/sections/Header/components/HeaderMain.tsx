import { ContactInfo } from "@/components/ContactInfo";
import { BookingButton } from "@/components/BookingButton";

export const HeaderMain = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex justify-center max-w-full">
      <div className="box-border caret-transparent flex justify-center">
        <div className="box-border caret-transparent">
          <div className="box-border caret-transparent flex">
            <div className="box-border caret-transparent">
              <div className="items-center box-border caret-transparent flex">
                <div className="box-border caret-transparent">
                  <div
                    href="/hotel-info"
                    className="text-[11px] font-light items-center box-border caret-transparent hidden tracking-[1.1px] leading-[11px] border border-stone-400 px-[11px] py-[8.8px] rounded-[30px] border-solid font-lato md:text-[13px] md:leading-[13px] md:px-[26px] md:py-[13px] hover:text-stone-400 hover:bg-white"
                  >
                    <span className="text-[11px] items-center box-border caret-transparent flex leading-[11px] md:text-[13px] md:leading-[13px]">
                      <span className="text-[11px] box-border caret-transparent block leading-[11px] md:text-[13px] md:leading-[13px]">
                        hotel info
                      </span>
                    </span>
                  </div>
                </div>
                <div className="box-border caret-transparent ml-[15px] md:ml-[45px]">
                  <ContactInfo />
                </div>
                <div className="box-border caret-transparent ml-[15px] md:ml-[45px]">
                  <BookingButton />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
