interface CollectionHeaderProps {
  title: string;
  description: string;
}

export default function CollectionHeader({ title, description }: CollectionHeaderProps) {
  return (
    <div className="bg-[#f8f7f5] border-b border-[#e8e8e8] px-5 md:px-10 py-10 md:py-16 text-center">
      <h1 className="font-heading font-bold text-[36px] md:text-[56px] text-[#0d0d0d] leading-[1.1] mb-3">
        {title}
      </h1>
      {description && (
        <p className="font-body text-[16px] text-[#555] leading-[1.6] max-w-[500px] mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}
