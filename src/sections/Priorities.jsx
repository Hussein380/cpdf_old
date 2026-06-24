import { fr } from 'date-fns/locale'
import React from 'react'
import ke22 from '../assets/22.jpg';
import ke23 from '../assets/23.jpg';
import ke24 from '../assets/24.jpg';
import ke25 from '../assets/25.jpg';
import ke26 from '../assets/26.jpg';
import ke28 from '../assets/28.jpg';
import youth_e from '../assets/youth_e.jpeg';

const Priorities = () => {
    return (
        <div className="py-16">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white">
                        Our Key <span className="text-primary ">Priorities</span>
                    </h2>
                    <p className="mt-4 text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                        At CPDYF, our mission is to empower the youth in Kenya to engage meaningfully in politics, build leadership capacities, and contribute to the political and socio-economic growth of the nation. Here are our key priorities.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                    {/* Priority 1 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transition-transform transform hover:scale-105">
                        <img
                            src={youth_e}
                            alt="Youth Empowerment"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white ">
                                👥 Youth Empowerment
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                Our foremost priority is empowering the youth by fostering leadership and political engagement, providing them with the tools to play a central role in shaping Kenya’s future.
                            </p>
                        </div>
                    </div>

                    {/* Priority 2 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transition-transform transform hover:scale-105">
                        <img
                            src={ke22}
                            alt="Political Inclusivity"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white ">
                                🤝 Political Inclusivity
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                We focus on increasing youth participation in political parties, aiming to eliminate barriers to active involvement in decision-making and leadership positions.
                            </p>
                        </div>
                    </div>

                    {/* Priority 3 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transition-transform transform hover:scale-105">
                        <img
                            src={ke24}
                            alt="Peacebuilding"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white ">
                                ✌️ Peacebuilding & Reconciliation
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                In light of Kenya's political history, we prioritize peacebuilding efforts and fostering ethnic reconciliation, ensuring a harmonious environment for youth to engage constructively in politics.
                            </p>
                        </div>
                    </div>

                    {/* Priority 4 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transform hover:scale-105">
                        <img
                            src={ke25}
                            alt="Policy Advocacy"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                                📜 Policy Advocacy
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                We work closely with youth leaders to advocate for policies that are inclusive and address the critical issues facing young people, such as employment, education, and health.
                            </p>
                        </div>
                    </div>

                    {/* Priority 5 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transition-transform transform hover:scale-105">
                        <img
                            src={ke26}
                            alt="Leadership Development"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                                🏆 Leadership Development
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                CPDYF focuses on nurturing young leaders through mentorship and training programs, helping them develop the necessary skills to effectively lead in both political and community settings.
                            </p>
                        </div>
                    </div>

                    {/* Priority 6 */}
                    <div className="group relative overflow-hidden rounded-lg shadow-xl bg-white dark:bg-gray-900 transition-transform transform hover:scale-105">
                        <img
                            src={ke28}
                            alt="Youth-Led Initiatives"
                            className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                                🌱 Youth-Led Initiatives
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-4">
                                Encouraging and supporting youth-led initiatives is crucial for sustainable change. CPDYF facilitates platforms for youth to propose and lead their own projects, driving positive transformations at all levels.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Priorities
