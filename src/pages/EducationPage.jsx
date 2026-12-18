/**
 * @file Education page
 */

import {useEffect, useState} from "react";
import yaml from "js-yaml";
import './EducationPage.css'

/**
 * Shows the videos from education.yaml
 * @returns {JSX.Element} The Education page
 */
function EducationPage() {
  const [page, setPage] = useState({});
  const [resources, setResources] = useState([]);

  useEffect(() => {
    /**
     * Loads education.yaml
     */
    async function loadEducation(){
      try{

        //read yaml
        const response = await fetch(`${import.meta.env.BASE_URL}education.yaml`);

        if(!response.ok){
          throw new Error("Failed to load education yaml");
        }

        //convert yaml to javascript
        const text = await response.text();
        const data = yaml.load(text);

        // store data
        setPage(data.page);
        setResources(data.resources || []);

      } catch(error){
        console.error("Error loading education resources:", error);
      }
    }

    loadEducation();

  }, []);

  return (
    <div className="education-page">

      <div className="page-header">
        <h2>{page.title || "Education"}</h2>
        <p>{page.description}</p>
      </div>

      <div className="video-grid">

        {resources.map((resource, index) => (
          <div key={index} className="video-card">

            <h3>{resource.title}</h3>

            <p>{resource.description}</p>

            {resource.url && (
              <iframe
                src={resource.url}
                title={resource.title}
                allowFullScreen
              />
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

export default EducationPage;