<!-- This file was generated with the assistance of an AI coding tool. -->
<!-- SPDX-License-Identifier: AGPL-3.0-or-later -->

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.svg">
    <img src="docs/images/banner-light.svg" width="100%" alt="IFC-Schema-Viewer. IFC schemas as a graph you can navigate, in the browser. IFC2X3, IFC4, IFC4X3 and IFC5, with links to the standards.">
  </picture>
</p>

<p align="center">
  More repositories about IFC:<br>
  <a href="https://github.com/marwiss/Dataregium"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/dataregium-dark.svg"><img src="docs/images/repos/dataregium-light.svg" height="36" alt="Dataregium"></picture></a>
  <a href="https://github.com/marwiss/Dataspatium"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/dataspatium-dark.svg"><img src="docs/images/repos/dataspatium-light.svg" height="36" alt="Dataspatium"></picture></a>
  <a href="https://github.com/marwiss/IFC-3Way-Merge"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/ifc-3way-merge-dark.svg"><img src="docs/images/repos/ifc-3way-merge-light.svg" height="36" alt="IFC-3Way-Merge"></picture></a>
  <a href="https://github.com/marwiss/IFC-DB"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/ifc-db-dark.svg"><img src="docs/images/repos/ifc-db-light.svg" height="36" alt="IFC-DB"></picture></a><br>
  <a href="https://github.com/marwiss/IFC-Examples"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/ifc-examples-dark.svg"><img src="docs/images/repos/ifc-examples-light.svg" height="36" alt="IFC-Examples"></picture></a>
  <a href="https://github.com/marwiss/IFC-Model-Ops"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/ifc-model-ops-dark.svg"><img src="docs/images/repos/ifc-model-ops-light.svg" height="36" alt="IFC-Model-Ops"></picture></a>
  <picture><source media="(prefers-color-scheme: dark)" srcset="docs/images/repos/ifc-schema-viewer-dark.svg"><img src="docs/images/repos/ifc-schema-viewer-light.svg" height="36" alt="IFC-Schema-Viewer"></picture>
</p>

IFC schemas as a graph you can navigate, in the browser. Open it at
**<https://marwiss.github.io/IFC-Schema-Viewer/>**; there is nothing to install. It shows:

- **EXPRESS**: IFC2X3 TC1, IFC4 ADD2 TC1 and IFC4X3 ADD2, parsed from their `.exp` files in the browser.
- **IFC5**: the IFCX schemas published on [ifcx.dev](https://ifcx.dev/) (`ifc@v5a`, `prop@v5a`, `ifc-mat@v1.0.0`,
  `usd@v1`, `nlsfb@v1`), read as JSON, with their components grouped per namespace.
- **Comparison**: an EXPRESS entity beside IFC5, through the code of `bsi::ifc::class` and the components that have the
  names of its attributes.
- **Structures**: 50 of IFC's structures, such as the spatial structure, property sets, materials, georeferencing and
  alignment, each drawn from the schema of the chosen version.
- **Property and quantity sets**: the Pset_ and Qto_ templates of each version with the entities they apply to and
  their properties, on every entity, as nodes in the graph, and in the comparison with IFC5.
- **Versions**: an entity or type across IFC2X3, IFC4 and IFC4X3 (new, changed and removed attributes, a changed
  supertype, new enumeration values), and what each schema adds and removes compared with the one before.
- **Links**: every entity, type, attribute and property set links to its page in the standard.

You can also open your own `.exp` or `.ifcx` files; they are read in the browser and sent nowhere.

[Dataspatium](https://github.com/marwiss/Dataspatium), an app for building models in the browser, links from a class in a
model to its page here (`#/IFC4/IfcWall`), and builds on this project's EXPRESS lexer and list of structures.
[Dataregium](https://github.com/marwiss/Dataregium), its server, does not use the viewer.

## Using it

The graph fills the middle of the page, with the details of the selected node beside it.

- **Click** a node for its details, **double-click** it to bring its neighbours into the graph, **Ctrl+click** (⌘+click)
  it to open its page in the standard.
- **Views**: *Neighbourhood* (the name and its relations, laid out with fCoSE), *Inheritance* (supertypes up to the root
  and every subtype below, laid out with ELK), *Whole tree* (every entity) and *IFC5 comparison*.
- **Relations** can be switched on and off: subtype, attribute, derive, inverse, select, underlying, value, uses (names
  that rules and derivations mention) and reverse (who refers to a name). Depth 2 brings in the neighbours' relations.
- The address names the schema, the name and the view (`#/IFC4/IfcWall/tree`), so a view can be linked to. Other pages
  link here in this form, so it is kept.

The notation borrows from EXPRESS-G (ISO 10303-11, annex D): entities are solid boxes and an abstract supertype is
marked `(ABS)`; defined, SELECT and ENUMERATION types are dashed; simple types have a double border; SUBTYPE OF is a
thick line ("1" marks ONEOF); attributes are thin lines with an open circle, dashed when OPTIONAL; derived and inverse
attributes are dotted, marked (DER) and (INV).

## What is shown of EXPRESS

| | |
|---|---|
| In the graph | entities, ABSTRACT, inheritance both ways, explicit attributes with their types, aggregates and bounds, OPTIONAL, INVERSE (with FOR), DERIVE (name and type), defined types, SELECT members, ENUMERATION values, redeclarations (`SELF\X.Y`) |
| As text in the panel | WHERE and UNIQUE rules, DERIVE expressions, `SUPERTYPE OF` expressions, STRING widths and FIXED, functions and global rules, the EXPRESS source of every declaration |
| Not at all | what rules mean (nothing is evaluated); MVDs; EXPRESS that the IFC schemas do not use (USE and REFERENCE FROM, CONSTANT, PROCEDURE, SUBTYPE_CONSTRAINT, EXTENSIBLE and GENERIC types, ANDOR and AND), which the parser skips and counts |

## IFC5 and the comparison

IFC5 (`ifcx_alpha`) is a draft. Its schemas are flat: a key such as `bsi::ifc::prop::IsExternal` has a value with a data
type, and there is no inheritance between keys, so the graph shows the namespaces as nested boxes and a component as its
structure (Object members, Array elements, Enum options).

IFC5 data names the class of a path with `bsi::ifc::class`, `{code, uri}`, where the code is an IFC 4.3 class name and
the URI is its bSDD identifier. The schemas say nothing more about how IFC4 maps to IFC5, so the comparison matches by
name and says so: an attribute against components with the same last part (`Name` → `bsi::ifc::prop::Name`), the
entity against a component named like it (`IfcAlignmentHorizontalSegment` →
`bsi::ifc::alignmenthorizontalsegment`), its attributes against that component's members, enumerations against Enum
options, and an IFC5 property against the IFC 4.3 property sets that have it. With an IFC5 data file opened, it also
shows which components stand on the paths that carry a given class code.

## Structures

The list in the page starts with IFC's structures: patterns of classes and objectified relationships that together carry one kind
of information. Each is drawn from the schema of the chosen version, with ELK from the top down:

- the classes of the structure, and the subtypes it asks for (the spatial structure shows the site, facility,
  building, storey and space classes, and in IFC4X3 the bridge, road, railway and marine facilities and their parts);
- each relationship (IfcRel…) as a diamond, with a line for each of its attributes to the class it points at,
  labelled with the attribute and, after ·, the inverse attributes that point back (`RelatingObject · IsDecomposedBy`);
- the attributes between the classes shown, the members of a SELECT, and a subtype line to the nearest supertype
  shown, dashed and saying which classes it skips when some are left out;
- the names the version does not have, listed beside the graph rather than guessed (georeferencing in IFC2X3, for
  instance, or alignment before IFC4X3).

## Property and quantity sets

Property and quantity sets are not in the `.exp` files; they come from IfcOpenShell's property set templates
(`Pset_IFC2X3.ifc`, `Pset_IFC4_ADD2.ifc`, `Pset_IFC4X3.ifc`: 317, 513 and 760 templates), STEP files read in the
browser. Each template says which entities it applies to (`IfcWall,IfcWallType`, or with a predefined type,
`IfcWall/PARAPET`), and has its properties with measure types and enumerations. An entity lists the sets that apply
to it and, folded, those of its supertypes; the neighbourhood shows its own sets as tags (the `pset` relation), a set
has its own page and graph, and the comparison with IFC5 matches IFC5 components to properties of the sets that apply
to the entity: `bsi::ifc::prop::IsExternal` to `Pset_WallCommon.IsExternal`.

## Versions

*Compare versions* on an entity or type loads the three EXPRESS schemas and shows, version by version, what changed
from the one before; *Compare with the version before* on a schema lists the entities and types it adds and removes.
Both match by name, so a renamed entity (IfcBuildingElement became IfcBuiltElement in IFC4X3) shows as removed in one
version and new in the next.

## Sources

Nothing is fetched until you pick a schema. Every file comes from an address that names a commit or a versioned file
and is refused unless its SHA-256 matches; the addresses and sums are in [src/sources.js](src/sources.js). The schemas
are not copied into this repository.

| Files | Source |
|---|---|
| IFC2X3 TC1, IFC4 ADD2 TC1 | [buildingSMART/IFC4.x-development](https://github.com/buildingSMART/IFC4.x-development) at 119bf71, `reference_schemas/` |
| IFC4X3 ADD2 | [xBimTeam/XbimEssentials](https://github.com/xBimTeam/XbimEssentials) at fc40c51, `Schemas/IFC4X3_ADD2.exp` (the same bytes as ThatOpen/engine_web-ifc's copy) |
| IFC5 | [ifcx.dev](https://ifcx.dev/) |
| Links and descriptions | [IfcOpenShell](https://github.com/IfcOpenShell/IfcOpenShell) at 3e88479, `ifcopenshell/util/schema/ifc*_{entities,types,properties}.json` (LGPL-3.0-or-later) |
| Property and quantity set templates | IfcOpenShell at 3e88479, `ifcopenshell/util/schema/Pset_IFC*.ifc` (LGPL-3.0-or-later) |

The IFC schemas and their documentation are © buildingSMART International Limited; IFC is a trademark of buildingSMART
International. This project is not affiliated with or endorsed by buildingSMART.

## Security

Text from the schema files is data. All of it reaches the page as text nodes or as labels drawn on the graph's canvas,
never as markup. The page's Content Security Policy allows only its own scripts and styles and connections to the two
hosts of the pinned files; links are made only to https addresses under the standards' known prefixes.

## Running and changing it

A static page without a build step. It must be served over http; it does not run from a file:

```sh
python -m http.server 8000 --bind 127.0.0.1     # then open http://127.0.0.1:8000/
```

Any static web server will do. The tests need Node and nothing else:

```sh
node --test "tests/*.test.js"           # parser, model, IFCX, comparison, graph, links, this page and the files themselves
node --test "tests/network/*.test.js"   # fetches the pinned files and checks sums, counts and links
```

A new version of a schema is a new address with its SHA-256 in `src/sources.js`, tried with the network tests. Faults and
wishes go to the [issues](https://github.com/marwiss/IFC-Schema-Viewer/issues).

`ifc.py` and `docker-compose.yml` are the repository's first version, from 2023, kept as they were: they put the
inheritance tree of an `.exp` file into Neo4j.

## Third-party libraries

[Cytoscape.js](https://js.cytoscape.org/) with [fCoSE](https://github.com/iVis-at-Bilkent/cytoscape.js-fcose) and
[ELK](https://github.com/kieler/elkjs) (through cytoscape-elk) are kept unchanged in [vendor/](vendor/) with their
licences; [vendor/README.md](vendor/README.md) lists versions, sources and SHA-256, and `tools/fetch_vendor.py` fetches
them again from npm. The design tokens in `css/tokens.css` come from Dataspatium.

## Licence

[AGPL-3.0-or-later](LICENSE). The libraries in `vendor/` keep their own licences; elkjs is used under
GPL-3.0-or-later, one of its two licences.
