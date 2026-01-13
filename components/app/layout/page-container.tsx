interface PageContainerProps {
    title:string
    children:React.ReactNode
}

export const PageContainer = ({title, children}:PageContainerProps) => {
  return (
    <div className="bg-white dark:bg-black min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tighter uppercase text-primary">
            {title}
          </h1>
          <div className="h-1 w-20 bg-slate-300 mt-4" />
        </div>
          {children}
      </div>
    </div>
  );
};
