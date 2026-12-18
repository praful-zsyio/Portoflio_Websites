import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Film,
  Instagram,
  Plus,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { createCreatorReel, deleteCreatorReel } from '../api/portfolioApi';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { ContactFooterSection } from '../components/sections/ContactFooterSection';

export const CreatorPage = ({
  portfolio,
  onCreatorChannelsChange,
  onReachOut,
}) => {
  const channels = portfolio.creator_channels || [];
  const [selectedHandle, setSelectedHandle] = useState('ALL');
  const [showAddForm, setShowAddForm] = useState(false);

  const [channelHandle, setChannelHandle] = useState(
    channels[0]?.handle || 'tech_with_praful'
  );
  const [title, setTitle] = useState('');
  const [reelUrl, setReelUrl] = useState('');
  const [topic, setTopic] = useState('Full-Stack Engineering');
  const [summary, setSummary] = useState('');
  const [tagsRaw, setTagsRaw] = useState('Django, React.js, Reels');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [formSuccess, setFormSuccess] = useState(null);

  const displayedChannels = useMemo(() => {
    if (selectedHandle === 'ALL') return channels;
    return channels.filter((c) => c.handle === selectedHandle);
  }, [channels, selectedHandle]);

  const allReels = useMemo(() => {
    return displayedChannels.flatMap((ch) =>
      (ch.reels || []).map((reel) => ({
        ...reel,
        channel_handle: reel.channel_handle || ch.handle,
      }))
    );
  }, [displayedChannels]);

  const handleCreateReel = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    try {
      const tags = tagsRaw
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const created = await createCreatorReel({
        channel_handle: channelHandle,
        title,
        reel_url: reelUrl,
        topic,
        summary,
        tags,
      });

      const nextChannels = channels.map((ch) =>
        ch.handle === created.channel_handle
          ? { ...ch, reels: [created, ...(ch.reels || [])] }
          : ch
      );
      onCreatorChannelsChange(nextChannels);
      setTitle('');
      setReelUrl('');
      setSummary('');
      setFormSuccess(`Added reel "${created.title}" to @${created.channel_handle}.`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save reel URL.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReel = async (reelId, ownerHandle) => {
    try {
      await deleteCreatorReel(reelId);
      const nextChannels = channels.map((ch) =>
        ch.handle === ownerHandle
          ? { ...ch, reels: (ch.reels || []).filter((r) => r.id !== reelId) }
          : ch
      );
      onCreatorChannelsChange(nextChannels);
    } catch {
      // Ignore deletion errors gracefully
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="pt-28"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pb-20 space-y-12">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-muted uppercase tracking-[0.25em] hover:text-text-primary transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stroke pb-8">
            <div>
              <p className="text-xs text-[#89AACC] uppercase tracking-[0.28em] mb-2">
                Creator Studio &amp; Social Reels
              </p>
              <h1 className="text-4xl md:text-6xl font-normal tracking-tight text-text-primary">
                Instagram <span className="font-display italic">Creator</span> Hub
              </h1>
              <p className="text-sm md:text-base text-muted mt-3 max-w-2xl">
                Official content channels showcasing technical builds on{' '}
                <a
                  href="https://www.instagram.com/tech_with_praful/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-primary underline decoration-stroke hover:decoration-[#89AACC]"
                >
                  @tech_with_praful
                </a>{' '}
                and creator reels on{' '}
                <a
                  href="https://www.instagram.com/otc_yuvraj_sonwane/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-primary underline decoration-stroke hover:decoration-[#89AACC]"
                >
                  @otc_yuvraj_sonwane
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              {['ALL', ...channels.map((c) => c.handle)].map((handle) => {
                const active = selectedHandle === handle;
                return (
                  <button
                    key={handle}
                    type="button"
                    onClick={() => setSelectedHandle(handle)}
                    className={`relative px-4 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                      active
                        ? 'text-bg border-text-primary font-medium'
                        : 'bg-surface text-muted border-stroke hover:text-text-primary'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="creator-channel-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-text-primary"
                      />
                    )}
                    <span className="relative z-10">
                      {handle === 'ALL' ? 'All Handles' : `@${handle}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Channel Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedChannels.map((channel, idx) => (
            <motion.div
              key={channel.handle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Tilt3DCard
                maxTilt={5}
                className="h-full rounded-3xl border border-stroke bg-surface p-6 space-y-5 hover:border-[#89AACC]/60"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={channel.avatar_url || '/praful-profile.jpg'}
                      alt={`@${channel.handle}`}
                      className="w-16 h-16 rounded-2xl object-cover object-top border border-stroke shrink-0"
                    />
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.22em] text-[#89AACC]">
                        {channel.platform} · {channel.category}
                      </span>
                      <h2 className="text-2xl font-display italic text-text-primary mt-0.5">
                        {channel.display_name}
                      </h2>
                      <p className="text-xs text-muted">@{channel.handle}</p>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed">
                  {channel.bio_summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {channel.content_pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="px-3 py-1 rounded-full bg-bg border border-stroke text-xs text-text-primary/85"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-stroke flex flex-wrap gap-3">
                  <a
                    href={channel.profile_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-text-primary text-bg px-4 py-2 text-xs uppercase tracking-wider font-medium hover:opacity-90"
                  >
                    <Instagram size={13} />
                    <span>Open Profile</span>
                    <ExternalLink size={11} />
                  </a>
                  <a
                    href={channel.reels_tab_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#89AACC]/50 bg-bg px-4 py-2 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC]"
                  >
                    <Film size={13} className="text-[#89AACC]" />
                    <span>Open Reels Tab</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>

        {/* Reels Collection + Add Verified Reel URL */}
        <section className="space-y-6 pt-4 border-t border-stroke">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs text-muted uppercase tracking-[0.3em] mb-1">
                Reel Links Registry
              </p>
              <h2 className="text-3xl md:text-4xl font-normal text-text-primary">
                Featured <span className="font-display italic">Reels</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-5 py-2.5 text-xs uppercase tracking-wider text-text-primary hover:border-[#89AACC] cursor-pointer self-start sm:self-auto"
            >
              <Plus size={14} className="text-[#89AACC]" />
              <span>{showAddForm ? 'Close Reel Form' : 'Add Reel URL'}</span>
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showAddForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleCreateReel}
                className="overflow-hidden"
              >
                <div className="rounded-3xl border border-stroke bg-surface p-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                        Channel
                      </label>
                      <select
                        value={channelHandle}
                        onChange={(e) => setChannelHandle(e.target.value)}
                        className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                      >
                        {channels.map((c) => (
                          <option key={c.handle} value={c.handle}>
                            @{c.handle}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                        Reel Title
                      </label>
                      <input
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Django API Deployment Guide"
                        className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                        Instagram Reel URL
                      </label>
                      <input
                        required
                        type="url"
                        value={reelUrl}
                        onChange={(e) => setReelUrl(e.target.value)}
                        placeholder="https://www.instagram.com/reel/..."
                        className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                        Topic
                      </label>
                      <input
                        required
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                        Tags (comma-separated)
                      </label>
                      <input
                        value={tagsRaw}
                        onChange={(e) => setTagsRaw(e.target.value)}
                        className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                      Summary / Caption Highlight
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder="Short overview of what viewers learn or see in this reel..."
                      className="w-full rounded-xl bg-bg border border-stroke px-3.5 py-2.5 text-sm text-text-primary focus:outline-none focus:border-[#89AACC]"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-red-400">{formError}</p>
                  )}
                  {formSuccess && (
                    <p className="text-xs text-emerald-400 inline-flex items-center gap-1.5">
                      <Check size={13} />
                      <span>{formSuccess}</span>
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="rounded-full bg-text-primary text-bg px-6 py-2.5 text-xs uppercase tracking-wider font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    {submitting ? 'Saving...' : 'Save Reel URL'}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {allReels.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {allReels.map((reel, idx) => (
                <motion.article
                  key={reel.id || reel.reel_url}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="rounded-3xl border border-stroke bg-surface p-5 flex flex-col justify-between gap-4 hover:border-[#89AACC]/60 transition-colors"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#89AACC]">@{reel.channel_handle}</span>
                      <span className="text-muted">{reel.topic}</span>
                    </div>
                    <h3 className="text-lg font-display italic text-text-primary">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-muted leading-relaxed">
                      {reel.summary}
                    </p>
                    {reel.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {reel.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-bg border border-stroke text-[11px] text-muted"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-stroke flex items-center justify-between gap-2">
                    <a
                      href={reel.reel_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#89AACC] hover:underline"
                    >
                      <Film size={12} />
                      <span>Watch Reel</span>
                      <ExternalLink size={11} />
                    </a>
                    {reel.id && (
                      <button
                        type="button"
                        onClick={() =>
                          handleDeleteReel(reel.id, reel.channel_handle)
                        }
                        aria-label={`Remove ${reel.title}`}
                        className="inline-flex items-center gap-1 text-xs text-red-400 hover:underline cursor-pointer"
                      >
                        <Trash2 size={12} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-stroke bg-surface/60 p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <h3 className="text-xl font-display italic text-text-primary">
                  Direct Instagram Reels &amp; Highlights
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  Instagram requires sign-in before individual reel links can be
                  indexed automatically. Open either Reels tab directly or click{' '}
                  <span className="text-text-primary">Add Reel URL</span> above to
                  pin specific <code className="text-[#89AACC]">/reel/...</code> links
                  and captions to your Django database.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {displayedChannels.map((ch) => (
                  <a
                    key={ch.handle}
                    href={ch.reels_tab_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-stroke bg-bg px-4 py-2.5 text-xs text-text-primary hover:border-[#89AACC]"
                  >
                    <Film size={13} className="text-[#89AACC]" />
                    <span>@{ch.handle} Reels</span>
                    <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
