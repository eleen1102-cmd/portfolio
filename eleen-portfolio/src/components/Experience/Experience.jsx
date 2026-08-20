import React from "react";

import skills from "../data/skills.json";
export const Experience = () => {
    return (
    <section id="experience">
        <h2>Experience</h2>
        <div>
            <div>
 {/* // .map will go through each element and map it to something else. 
 // at each index take the skill and id */}
                {skills.map((skill, id) => {
                    return ( 
                    <div key={id}>
                        <div>
                            <img src={skill.imageSrc} alt={skill.title}/>
                            </div>
                    </div>
                    );
                })}
                </div>
            <ul></ul>
        </div>
    </section>
    );
};