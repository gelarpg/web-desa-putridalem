export const ListPulseLoader = () => {
  return (
    <div className=" w-full mx-auto">
      <div className="animate-pulse flex space-x-4 items-center">
        <div className="flex-1 space-y-6 py-1">
          <div className="h-2 bg-slate-300 rounded w-full"></div>
        </div>
      </div>
    </div>
  );
};

export function ProductLoader() {
  return (
    <div className="w-full  mx-auto">
      <div className="animate-pulse flex space-x-4 items-center">
        <div className="flex-1 space-y-6 py-1">
          <div className="h-60 min-h-60 bg-slate-300 w-full rounded-md"></div>
          <div className="h-2 bg-slate-300 rounded w-12"></div>
          <div className="h-2 bg-slate-300 rounded w-32"></div>
        </div>
      </div>
    </div>
  );
}

export function ArticleLoader () {
  return (
    <div className=" w-full mx-auto p-2 border rounded-lg">
      <div className="animate-pulse flex space-x-4 items-center">
        <div className="flex-1 space-y-6 py-1">
          <div className="h-32 lg:h-52 bg-slate-300 w-full rounded-md"></div>
          <div className="h-2 bg-slate-300 rounded w-full"></div>
          <div className="h-2 bg-slate-300 rounded w-32"></div>
        </div>
      </div>
    </div>
  );
};

export function ProfileLoader() {
  return (
    <div className="w-full mx-auto">
      <div className="animate-pulse flex space-x-4 items-center">
        <div className="flex-1 space-y-6 py-1">
          <div className="h-60 lg:h-80 bg-slate-300 w-full rounded-md"></div>
          <div className="flex flex-col justify-center item-center gap-5"></div>
        </div>
      </div>
    </div>
  );
}

export function VillageHeroLoader() {
  return (
    <div className="w-full h-screen mx-auto">
      <div className="animate-pulse flex space-x-4 items-center">
        <div className="flex-1 space-y-6 py-1">
          <div className="h-60 lg:h-screen bg-slate-300 w-full rounded-md"></div>
          <div className="flex flex-col justify-center item-center gap-5"></div>
        </div>
      </div>
    </div>
  );
}

export const PostLoader = () => {
  return (
    <div className="w-full shadow-sm bg-white border border-gray-200 p-4 rounded-xl">
      <div className="flex justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex animate-pulse">
            <div className="flex-shrink-0">
              <span className="size-10 block bg-slate-300 rounded-full"></span>
            </div>
          </div>
          <div className="flex flex-col justify-start">
            <div className="w-32">
              <ListPulseLoader />
            </div>
            <span className="w-20">
              <ListPulseLoader />
            </span>
          </div>
        </div>
      </div>
      <ListPulseLoader />
      <ListPulseLoader />
      <div className="w-52">
        <ListPulseLoader />
      </div>

      <div className="flex justify-between item-center mt-4">
        <span className="w-10">
          <ListPulseLoader />
        </span>
        <span className="w-10">
          <ListPulseLoader />
        </span>
        <span className="w-10">
          <ListPulseLoader />
        </span>
      </div>
    </div>
  );
};

