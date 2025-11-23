# Legal Document Generator

A Nest.js backend service for generating legal documents in HTML and PDF formats based on templates.

## Setup Instructions

1.  **Install Dependencies**
    ```bash
    pnpm install
    ```

2.  **Start the Server**
    ```bash
    pnpm start
    ```
    The server will start on `http://localhost:3000`.

## Architecture Overview

The project follows a standard Nest.js modular architecture:

-   **DocumentsModule**: Encapsulates the document generation feature.
-   **DocumentsController**: Handles HTTP requests (`POST /documents/generate`) and input validation.
-   **DocumentsService**: Contains the business logic for:
    -   Loading templates based on ID and version.
    -   Injecting data into templates.
    -   Generating output in the requested format (HTML or PDF).
-   **Templates**: Stored in `src/templates/{version}/`.
    -   HTML templates use **Handlebars** (`.hbs`).
    -   PDF templates use **JavaScript** (`.js`) exporting **pdfmake** document definitions.

## Key Decisions

1.  **PDF Generation Strategy**:
    -   Initially considered **Puppeteer** (headless Chrome) for HTML-to-PDF conversion.
    -   **Decision**: Switched to **pdfmake** to avoid the heavy dependency because chromium instance with running a headless browser. PDF templates are defined as JavaScript objects, which offers precise control over layout without rendering HTML.

2.  **Template Engine for HTML**:
    -   Selected **Handlebars** for its simplicity and widespread use in the Node.js ecosystem for text/HTML interpolation.

3.  **Versioning**:
    -   Implemented a simple directory-based versioning strategy (`src/templates/v1`, `src/templates/v2`). This allows easy addition of new template versions without breaking existing integrations.

4.  **Validation**:
    -   Used `class-validator` and `class-transformer` to ensure structured and valid input data.

5.  **Package Manager**:
    - Selected **pnpm** over **npm** for its efficiency, disk space saving (content-addressable storage), and stricter dependency management, which helps avoid phantom dependencies.

6.  **Project Structure**:
    -   Kept the default Nest.js skeleton without additional layers (like separate repository/domain layers) to avoid over-engineering for a single API. The structure remains scalable for future feature additions.

7.  **Cleanup**:
    -   Removed default Nest.js boilerplate files (`AppController`, `AppService`) to keep the project skeleton clear and focused only on necessary components.

## How to Test

You can test the endpoint using `curl` or Postman.

### 1. Generate HTML Document (Version 1)
```bash
curl -X POST http://localhost:3000/documents/generate \
  -H "Content-Type: application/json" \
  -d '{
    "templateId": "contract",
    "version": "v1",
    "format": "html",
    "data": {
      "client": {
        "name": "John Doe",
        "address": {
          "city": "New York"
        }
      },
      "date": "2023-10-27"
    }
  }'
```

### 2. Generate PDF Document (Version 2)
```bash
curl -X POST http://localhost:3000/documents/generate \
  -H "Content-Type: application/json" \
  -d '{
    "templateId": "contract",
    "version": "v2",
    "format": "pdf",
    "data": {
      "client": {
        "name": "Jane Doe",
        "address": {
          "city": "London"
        }
      },
      "date": "2023-10-27"
    }
  }' \
  --output contract.pdf
```
