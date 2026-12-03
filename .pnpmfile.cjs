module.exports = {
  hooks: {
    readPackage(manifest) {
      if (manifest.name === 'fabric' && manifest.optionalDependencies?.canvas) {
        delete manifest.optionalDependencies.canvas
        delete manifest.dependencies?.canvas
      }
      return manifest
    },
  },
}
