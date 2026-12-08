import { assetUrl } from '../assetUrl';

const team = [
  { name: 'John Smith',    title: 'CEO and Founder',         bio: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy', img: 'team-1.png' },
  { name: 'Jane Doe',      title: 'Director of Operations',  bio: '7+ years of experience in project management and team leadership. Strong organizational and communication skills', img: 'team-2.png' },
  { name: 'Michael Brown', title: 'Senior SEO Specialist',   bio: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization', img: 'team-3.png' },
  { name: 'Emily Johnson', title: 'PPC Manager',             bio: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis', img: 'team-4.png' },
  { name: 'Brian Williams',title: 'Social Media Specialist', bio: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement', img: 'team-5.png' },
  { name: 'Sarah Kim',     title: 'Content Creator',         bio: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries', img: 'team-6.png' },
];

const Team = () => {
  return (
    <section id="about" tabIndex={-1} className="py-16 md:py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12 md:mb-16">
        <h2 className="text-4xl font-medium bg-[#B9FF66] px-3 py-1 rounded-lg shrink-0">Team</h2>
        <p className="text-base font-normal text-[#191A23] max-w-md leading-snug">
          Meet the skilled and experienced team behind our successful digital marketing strategies
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {team.map((member) => (
          <div
            key={member.name}
            className="border border-[#191A23] rounded-[40px] p-8 md:p-[40px_35px] shadow-[0_5px_0_#191A23] relative flex flex-col"
          >
            <img
              src={assetUrl('logo-linkedin.svg')}
              alt=""
              className="absolute top-8 right-8 w-9 h-9 opacity-60"
            />

            <div className="flex items-end gap-3 min-[375px]:gap-5 mb-6 pr-8 min-[375px]:pr-12">
              <img
                src={assetUrl(member.img)}
                alt=""
                className="w-[70px] h-[70px] min-[375px]:w-[90px] min-[375px]:h-[90px] object-cover rounded-2xl shrink-0"
              />
              <div className="flex min-w-0 flex-col pb-1 break-words">
                <span className="text-xl font-normal text-[#191A23]">{member.name}</span>
                <span className="text-sm font-normal text-[#191A23] mt-0.5">{member.title}</span>
              </div>
            </div>

            <hr className="border-[#191A23] mb-6" />

            <p className="text-base font-normal text-[#191A23] leading-relaxed">{member.bio}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-end mt-10">
        <button type="button" disabled title="All team members are shown above" className="bg-[#65666D] text-white px-10 py-5 rounded-[14px] text-lg font-normal w-full sm:w-auto">
          See all team
        </button>
      </div>
    </section>
  );
};

export default Team;
