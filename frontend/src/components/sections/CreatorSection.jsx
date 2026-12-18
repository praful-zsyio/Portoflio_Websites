import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Film, Instagram } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { Tilt3DCard } from '../Tilt3DCard';

export const CreatorSection = ({ profile, creatorChannels = [] }) => {
  const navigate = useNavigate();

  const fullName = `${profile.first_name.charAt(0)}${profile.first_name
    .slice(1)
    .toLowerCase()} ${profile.last_name.charAt(0)}${profile.last_name
    .slice(1)
    .toLowerCase()}`;
  const avatarSrc = profile.avatar_url || '/praful-profile.jpg';

  const totalReels = creatorChannels.reduce(
    (sum, ch) => sum + (ch.reels ? ch.reels.length : 0),
    0
  );

  return (
    <section
      id="creator"
      className="bg-bg py-14 md:py-20 border-t border-stroke/70 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                style={{ transformOrigin: 'left' }}
                className="w-8 h-px bg-stroke inline-block"
                aria-hidden="true"
              />
              <span className="text-xs text-muted uppercase tracking-[0.3em]">
                Creator &amp; Reels
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-text-primary">
              Content across <span className="font-display italic">Instagram</span>
            </h2>
            <p className="text-sm md:text-base text-muted mt-3 max-w-xl">
              Follow engineering walkthroughs on{' '}
              <span className="text-text-primary">@tech_with_praful</span> and
              creator stories on{' '}
              <span className="text-text-primary">@otc_yuvraj_sonwane</span>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/creator')}
            className="inline-flex relative group rounded-full cursor-pointer shrink-0 self-start md:self-auto"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-[2px] rounded-full accent-gradient animate-gradient-shift opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-text-primary group-hover:border-transparent transition-colors">
              <span>Explore Creator Page</span>
              <ArrowRight size={15} />
            </span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-5"
          >
            <Tilt3DCard
              maxTilt={7}
              className="h-full rounded-3xl border border-stroke bg-surface overflow-hidden flex flex-col justify-between p-5"
            >
              <div className="relative rounded-2xl overflow-hidden border border-stroke aspect-[4/4.2] bg-bg">
                <img
                  src={avatarSrc}
                  alt={fullName}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg via-bg/50 to-transparent"
                />
                <div
                  style={{ transform: 'translateZ(22px)' }}
                  className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#89AACC]">
                      Founder &amp; Creator
                    </p>
                    <h3 className="text-2xl font-display italic text-text-primary leading-tight">
                      {fullName}
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface/90 border border-stroke text-[11px] text-text-primary tabular-nums">
                    {creatorChannels.length} Handles
                  </span>
                </div>
              </div>

              <div className="pt-4 space-y-4">
                <p className="text-sm text-muted leading-relaxed">
                  Sharing full-stack architecture, Django REST deployments, React
                  UIs, and founder updates from Zsyio Technology.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/creator')}
                    className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg px-5 py-2.5 text-xs uppercase tracking-wider font-medium hover:opacity-90 cursor-pointer"
                  >
                    <Film size={13} />
                    <span>
                      {totalReels > 0 ? `Creator & ${totalReels} Reels` : 'Creator Hub'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/work')}
                    className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-5 py-2.5 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] cursor-pointer"
                  >
                    <span>Open Work</span>
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Right: Verified Instagram Channel Cards */}
          <div className="lg:col-span-7 flex flex-col gap-5 justify-between">
            {creatorChannels.map((channel, idx) => (
              <motion.article
                key={channel.handle}
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                viewport={{ once: true, amount: 0.2 }}
                className="flex-1 rounded-3xl border border-stroke bg-surface p-6 flex flex-col justify-between gap-4 hover:border-[#89AACC]/60 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full border border-stroke overflow-hidden bg-bg shrink-0">
                        <img
                          src={channel.avatar_url || avatarSrc}
                          alt={`@${channel.handle}`}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#89AACC]">
                          {channel.platform} · {channel.category}
                        </p>
                        <h3 className="text-xl md:text-2xl font-display italic text-text-primary">
                          @{channel.handle}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={channel.profile_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-stroke bg-bg px-3.5 py-1.5 text-xs text-text-primary hover:border-[#89AACC] transition-colors"
                      >
                        <Instagram size={12} className="text-[#89AACC]" />
                        <span>Profile</span>
                        <ExternalLink size={11} />
                      </a>
                      <a
                        href={channel.reels_tab_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#89AACC]/50 bg-bg px-3.5 py-1.5 text-xs text-[#89AACC] hover:border-[#89AACC] transition-colors"
                      >
                        <Film size={12} />
                        <span>Reels</span>
                        <ExternalLink size={11} />
                      </a>
                    </div>
                  </div>

                  <p className="text-sm text-muted leading-relaxed">
                    {channel.bio_summary}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {channel.content_pillars.map((pillar) => (
                      <span
                        key={pillar}
                        className="px-3 py-1 rounded-full bg-bg border border-stroke text-[11px] text-text-primary/85"
                      >
                        {pillar}
                      </span>
                    ))}
                  </div>

                  {channel.reels && channel.reels.length > 0 && (
                    <div className="pt-2 border-t border-stroke/70 flex flex-wrap gap-2">
                      {channel.reels.slice(0, 2).map((reel) => (
                        <a
                          key={reel.id || reel.reel_url}
                          href={reel.reel_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#89AACC] hover:underline"
                        >
                          <Film size={12} />
                          <span>{reel.title}</span>
                          <ExternalLink size={10} />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
