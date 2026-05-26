import Card from "./Card";

function ProfileCard({profile}) {
    return (
        <Card>
            <div className="relative">              
                <div className="flex items-start gap-4">
                    <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="w-20 h-20 rounded-2xl object-cover"
                    />
                    <div>
                        <h1 className="text-xl font-bold">{profile.name}</h1>
                        <p className="text-gray-500 dark:text-gray-400">{profile.job}</p>
                    </div>
                </div>

                <div className="flex gap-2 mt-4">
                    {profile.socialNetwork.map((social, index) => (
                        <a
                            key={index}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-gray-200 text-gray-600 hover:border-gray-400 rounded-md px-2.5 py-0.5 text-xs transition-colors"
                        >
                            {social.name}
                        </a>
                    ))}
                </div>
            </div>
        </Card>
    )
}

export default ProfileCard