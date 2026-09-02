import { Link } from 'react-router-dom';

function UserCard({ user, matchScore, matchingSkills }) {
  return (
    <Link
      to={`/users/${user._id}`}
      className="group relative block bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden border border-ink/5"
    >
      {/* Torn edge effect at top */}
      <div className="h-2 bg-gradient-to-r from-teal via-amber to-teal bg-[length:200%_100%] group-hover:bg-[position:100%_0] transition-all duration-700" />

      <div className="p-5">
        <div className="flex items-center gap-3 mb-4">
          {user.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-paper shadow-sm"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-ink flex items-center justify-center text-paper font-display text-xl">
              {user.name?.[0]}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-lg text-ink truncate">
              {user.name}
            </h3>
            <p className="text-xs font-mono uppercase tracking-wide text-ink/50">
              {user.role}
            </p>
          </div>
          {matchScore !== undefined && (
            <span className="font-mono text-xs bg-ink text-paper px-2 py-1 rounded-full whitespace-nowrap">
              {matchScore} MATCH{matchScore !== 1 ? 'ES' : ''}
            </span>
          )}
        </div>

        {/* Perforated divider */}
        <div className="relative my-3">
          <div className="border-t-2 border-dashed border-ink/15" />
          <div className="absolute -left-5 -top-2 w-4 h-4 rounded-full bg-paper" />
          <div className="absolute -right-5 -top-2 w-4 h-4 rounded-full bg-paper" />
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-teal mb-1.5">
              Teaches
            </p>
            <div className="flex flex-wrap gap-1">
              {(matchingSkills || user.skillsToTeach)?.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs bg-teal-light text-teal px-2 py-0.5 rounded"
                >
                  {skill}
                </span>
              ))}
              {(!user.skillsToTeach || user.skillsToTeach.length === 0) && (
                <span className="text-xs text-ink/30 italic">None listed</span>
              )}
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-amber mb-1.5">
              Wants
            </p>
            <div className="flex flex-wrap gap-1">
              {user.skillsToLearn?.slice(0, 3).map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs bg-amber-light text-amber px-2 py-0.5 rounded"
                >
                  {skill}
                </span>
              ))}
              {(!user.skillsToLearn || user.skillsToLearn.length === 0) && (
                <span className="text-xs text-ink/30 italic">None listed</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default UserCard;