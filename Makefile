# Address and port for `make serve`. 0.0.0.0 answers on every network
# interface, so other machines on the local network can open the site.
HOST ?= 0.0.0.0
PORT ?= 4187

.PHONY: serve shots images

# Build the production site and serve it to the local network.
serve:
	yarn -s build
	yarn -s preview --host $(HOST) --port $(PORT) --strictPort

# Photograph the projects that have a screen (see scripts/media/config.js),
# then resize. `make shots PROJECT=lgtm-studio` captures one project.
shots:
	yarn -s shots $(PROJECT)

# Resize the pictures in media/<project>/ into static/images/projects/.
# Run it after dropping in a photo.
images:
	yarn -s images
