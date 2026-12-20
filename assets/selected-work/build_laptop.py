"""Build the editable laptop, its web model, and the matching fallback render.

Run from the workspace with Blender in background mode and --python this file.
"""

import json
from math import cos, pi, radians, sin, tan
from pathlib import Path

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "assets" / "selected-work"
MEDIA = ROOT / "public" / "media" / "selected-work"
MEDIA.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene


def metal(name, color, metallic, roughness):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    shader = next(node for node in mat.node_tree.nodes if node.type == "BSDF_PRINCIPLED")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Roughness"].default_value = roughness
    mat.diffuse_color = (*color, 1)
    return mat


shell = metal("Gunmetal aluminium", (.085, .091, .105), .76, .32)
deck = metal("Satin gunmetal", (.117, .122, .136), .62, .39)
accent = metal("Machined edges", (.25, .26, .29), .82, .27)
recess = metal("Recesses", (.016, .019, .026), .25, .52)
keycap = metal("Matte key caps", (.034, .038, .048), .04, .52)
legend = metal("Etched legends", (.46, .49, .55), .03, .48)
pad = metal("Glass trackpad", (.075, .082, .10), .37, .33)
bezel = metal("Carbon display bezel", (.018, .021, .028), .3, .34)
glass = metal("Screen glass", (.008, .012, .022), .18, .48)


def slab(name, width, depth, height, radius, material, location, chamfer=.015):
    outline = []
    for cx, cy, start in [
        (width / 2 - radius, depth / 2 - radius, 0),
        (-width / 2 + radius, depth / 2 - radius, 90),
        (-width / 2 + radius, -depth / 2 + radius, 180),
        (width / 2 - radius, -depth / 2 + radius, 270),
    ]:
        for step in range(6):
            angle = radians(start + step * 18)
            outline.append((cx + radius * cos(angle), cy + radius * sin(angle)))
    count = len(outline)
    verts = [(x, y, z) for z in (-height / 2, height / 2) for x, y in outline]
    faces = [tuple(reversed(range(count))), tuple(range(count, count * 2))]
    faces.extend((i, (i + 1) % count, count + (i + 1) % count, count + i) for i in range(count))
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.data.materials.append(material)
    if chamfer:
        bevel = obj.modifiers.new("Machined bevel", "BEVEL")
        bevel.width = chamfer
        bevel.segments = 2
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=bevel.name)
    return obj


def joined(objects, name):
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    result = bpy.context.object
    result.name = name
    result.select_set(False)
    return result


slab("Lower chassis", 8.70, 5.78, .27, .28, shell, (0, -.24, .167), .052)
slab("Machined lip", 8.71, 5.79, .04, .27, accent, (0, -.24, .288), .013)
slab("Keyboard deck", 8.64, 5.71, .095, .25, deck, (0, -.24, .321), .028)
slab("Keyboard tray", 7.27, 2.61, .032, .14, recess, (0, .57, .366), .01)
slab("Trackpad seam", 3.54, 1.51, .017, .12, recess, (0, -1.80, .372), .004)
slab("Trackpad", 3.45, 1.43, .024, .11, pad, (0, -1.80, .375), .012)
slab("Front finger notch", .91, .11, .038, .045, recess, (0, -3.104, .272), .008)

for side in (-1, 1):
    for y in (.88, 1.59):
        slab("Recessed side port", .014, .31, .07, .006, recess, (side * 4.35, y, .177), 0)
    for y in (-2.61, 2.18):
        slab("Rubber foot", .9, .19, .035, .074, recess, (side * 3.29, y, .021), .005)

keys, letters = [], []
rows = [
    (1.65, .25, [("esc", 1.3)] + [(str(i), 1) for i in range(1, 13)]),
    (1.28, .365, [(ch, 1) for ch in "`1234567890-="] + [("delete", 1.45)]),
    (.82, .365, [("tab", 1.45)] + [(ch, 1) for ch in "QWERTYUIOP[]"] + [("\\", 1.0)]),
    (.36, .365, [("caps", 1.75)] + [(ch, 1) for ch in "ASDFGHJKL;'"] + [("return", 1.7)]),
    (-.10, .365, [("shift", 2.0)] + [(ch, 1) for ch in "ZXCVBNM,./"] + [("shift", 2.45)]),
    (-.56, .34, [("fn", 1.0), ("ctrl", 1.0), ("alt", 1.0), ("cmd", 1.3), ("", 4.8),
                 ("cmd", 1.3), ("alt", 1.0), ("<", 1.0), ("^", 1.0), (">", 1.0)]),
]
for y, cap_depth, layout in rows:
    increment = 7.02 / sum(units for _, units in layout)
    left = -3.51
    for label, units in layout:
        width = units * increment
        x = left + width / 2
        keys.append(slab("Key", width - .052, cap_depth, .057, .035, keycap, (x, y, .401), .012))
        if label:
            text = bpy.data.curves.new("Key legend", "FONT")
            text.body = label
            text.align_x = "CENTER"
            text.align_y = "CENTER"
            text.size = .107 if len(label) == 1 else .072
            obj = bpy.data.objects.new("Legend", text)
            scene.collection.objects.link(obj)
            obj.location = (x, y, .431)
            obj.data.materials.append(legend)
            letters.append(obj)
        left += width
joined(keys, "Keyboard caps")
bpy.ops.object.select_all(action="DESELECT")
for letter in letters:
    letter.select_set(True)
bpy.context.view_layer.objects.active = letters[0]
bpy.ops.object.convert(target="MESH")
joined(list(bpy.context.selected_objects), "Keyboard legends")

for x in (-2.82, 2.82):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=.115, depth=1.12, location=(x, 2.40, .36), rotation=(0, pi / 2, 0))
    hinge = bpy.context.object
    hinge.name = "Display hinge"
    hinge.data.materials.append(recess)

tilt = radians(76)
rotation = Matrix.Rotation(tilt, 3, "X")
hinge_origin = Vector((0, 2.36, .36))


def lid_part(name, width, height, thickness, radius, material, center_y, depth):
    center = hinge_origin + rotation @ Vector((0, center_y, depth))
    obj = slab(name, width, height, thickness, radius, material, center, min(thickness * .27, .038))
    obj.rotation_euler.x = tilt
    return obj


lid_part("Display housing", 8.70, 5.59, .16, .23, shell, 2.744, -.012)
lid_part("Display perimeter", 8.64, 5.50, .045, .2, accent, 2.75, .062)
lid_part("Display bezel", 8.55, 5.42, .039, .17, bezel, 2.75, .085)
screen_width = 8.22
screen_height = screen_width / 1.6
screen_y = 2.79
lid_part("ScreenGlass", screen_width, screen_height, .012, .05, glass, screen_y, .103)
camera_dot = lid_part("Webcam aperture", .07, .07, .01, .031, pad, 5.44, .108)
camera_dot.location.x = .0
display_center = hinge_origin + rotation @ Vector((0, screen_y, .126))

# A fixed camera shared by the browser scene and its transparent fallback render.
camera_data = bpy.data.cameras.new("Exhibition camera")
camera = bpy.data.objects.new("Exhibition camera", camera_data)
scene.collection.objects.link(camera)
camera.location = (8.35, -15.4, 7.55)
target = Vector((0, .18, 2.13))
back = (camera.location - target).normalized()
right = Vector((0, 0, 1)).cross(back).normalized()
up = back.cross(right)
camera.rotation_euler = Matrix((right, up, back)).transposed().to_euler()
vertical_fov = 32
camera_data.sensor_fit = "VERTICAL"
camera_data.sensor_height = 24
camera_data.lens = 24 / (2 * tan(radians(vertical_fov / 2)))
scene.camera = camera
scene.render.resolution_x = 1280
scene.render.resolution_y = 960
scene.render.resolution_percentage = 100

world = bpy.data.worlds.new("Studio ambient")
world.use_nodes = True
background = next(node for node in world.node_tree.nodes if node.type == "BACKGROUND")
background.inputs[0].default_value = (.35, .39, .48, 1)
background.inputs[1].default_value = .35
scene.world = world


def light(name, location, energy, color, size, height):
    source = bpy.data.lights.new(name, "AREA")
    source.energy = energy
    source.color = color
    source.shape = "RECTANGLE"
    source.size = size
    source.size_y = height
    obj = bpy.data.objects.new(name, source)
    scene.collection.objects.link(obj)
    obj.location = location
    obj.rotation_euler = (target - obj.location).to_track_quat("-Z", "Y").to_euler()


light("Key softbox", (-5.3, -6.5, 10.5), 1800, (.95, .965, 1), 7, 4)
light("Cold rim", (6.8, 4.1, 7.2), 1750, (.44, .61, 1), 5, 2.5)
light("Front fill", (3.6, -8.1, 4.2), 610, (.91, .94, 1), 6, 5)


def web(vector):
    return [round(vector.x, 6), round(vector.z, 6), round(-vector.y, 6)]


bpy.context.view_layer.update()
corners = []
for x, y in [(-1, 1), (1, 1), (1, -1), (-1, -1)]:
    vertex = display_center + rotation @ Vector((x * screen_width / 2, y * screen_height / 2, 0))
    projected = world_to_camera_view(scene, camera, vertex)
    corners.append([round(projected.x * 1280, 4), round((1 - projected.y) * 960, 4)])

config = {
    "width": 1280,
    "height": 960,
    "camera": {"position": web(camera.location), "target": web(target), "fov": vertical_fov},
    "screen": {"position": web(display_center), "angle": tilt - pi / 2, "width": screen_width, "height": screen_height, "corners": corners},
}
(ROOT / "src" / "data" / "laptop-view.json").write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")

bpy.ops.object.select_all(action="DESELECT")
for obj in scene.objects:
    obj.select_set(obj.type == "MESH")
bpy.ops.export_scene.gltf(filepath=str(MEDIA / "laptop.glb"), export_format="GLB", use_selection=True,
                         export_meshopt_compression_enable=True)
bpy.ops.object.select_all(action="DESELECT")

scene.render.engine = "CYCLES"
scene.cycles.samples = 28
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.filepath = str(MEDIA / "laptop-poster.png")
bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE / "laptop.blend"))
bpy.ops.render.render(write_still=True)
