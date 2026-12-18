/**
 * @file Loads YAML files from the public folder
 */

import yaml from 'js-yaml'

/**
 * Loads a YAML file
 * @param {string} fileName - YAML file name
 * @returns {Promise<object>} The file data
 */
async function loadYaml(fileName) {
  // Read YAML from the public folder
  const response = await fetch(`${import.meta.env.BASE_URL}${fileName}`)

  if (!response.ok) {
    throw new Error('Failed to load ' + fileName)
  }

  // Convert YAML to JS
  const text = await response.text()
  const data = yaml.load(text)

  return data
}

export default loadYaml
