import { FaWhatsapp } from "react-icons/fa6";
import { FacebookShareButton, WhatsappShareButton } from "react-share";
import { Article } from "@/lib/types/articleType";
import PrelineScript from "@/components/PrelineScript";
import { PiShareFat } from "react-icons/pi";
import { HiOutlineLink } from "react-icons/hi";
import { RiFacebookCircleLine } from "react-icons/ri";

interface Props {
  article?: Article;
}
const NewsShareDropdown = ({ article }:Props) => {
  const shareUrl = `${window.location.origin}/news/${article?.id}/${article?.slug}`;
  // const description = article?.content?.slice(0, 150).replace(/<[^>]+>/g, "");
  const title = article?.title;

  const copyToClipboard = (text: string) => navigator.clipboard.writeText(text);
  return (
    <>
      <div className="hs-dropdown inline-flex [--placement:top-right] ">
        <button
          id="hs-dropdown-share"
          type="button"
          className="hs-dropdown-toggle flex justify-end items-center gap-x-2 text-gray-900 px-2 py-1 text-sm rounded-full gap-1"
        >
          <PiShareFat size={20}  />
          Bagikan
        </button>
        <div
          className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 w-fit hidden z-20 mt-2 text-xs bg-white rounded-md p-2 mr-2 shadow-md"
          aria-labelledby="hs-dropdown-share"
        >
          <WhatsappShareButton url={`${shareUrl}`} title={`${title}`}>
            <p className="text-gray-900 text-sm hover:bg-gray-200 hover:rounded-lg p-1 flex justify-start items-center gap-2">
              <FaWhatsapp size={20} />
              Whatsapp
            </p>
          </WhatsappShareButton>
          <br />
          <FacebookShareButton url={`${shareUrl}`} title={`${title}`}>
            <p className="text-gray-900 text-sm hover:bg-gray-200 hover:rounded-lg p-1 flex justify-start items-center gap-2">
              <RiFacebookCircleLine  size={20} />
              Facebook
            </p>
          </FacebookShareButton>
          <br />
          <button
            className="w-full text-gray-900 text-sm hover:bg-gray-200 hover:rounded-lg p-1 flex justify-start items-center gap-2"
            onClick={() => copyToClipboard(`${shareUrl}`)}
          >
            <HiOutlineLink size={20} />
            Salin Link
          </button>
        </div>
      </div>
      <PrelineScript/>
    </>
  );
};

export default NewsShareDropdown;
