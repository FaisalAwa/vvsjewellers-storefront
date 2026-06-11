interface CollectionHeaderProps {
  title: string;
  description: string;
}

export default function CollectionHeader({ title, description }: CollectionHeaderProps) {
  return (
    <div className="px-5 md:px-[96px] py-16 md:py-[128px] bg-gradient-to-b from-black via-[#0a0a0a] to-black border-b border-brand-primary/20 text-center">
      <p className="font-sub font-bold text-[12px] text-brand-primary tracking-[3.6px] uppercase mb-4">
        PREMIUM COLLECTION
      </p>
      <h1
        className="font-heading text-[56px] md:text-[108px] text-white leading-none tracking-[-3.2px]"
        style={{ textShadow: '0px 0px 20px rgba(255,215,0,0.3)' }}
      >
        {title}
      </h1>
      {description && (
        <p className="font-body font-light text-[16px] text-[#9ca3af] leading-[26px] max-w-[560px] mx-auto mt-6">
          {description}
        </p>
      )}
    </div>
  );
}
