<?php

namespace Database\Seeders;

use App\Models\Campus;
use App\Models\Department;
use App\Models\Hostel;
use App\Models\Room;
use App\Models\Section;
use App\Models\Service;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedCampuses();
        $this->seedDepartments();
        $this->seedServices();
        $this->seedUsers();
        $this->seedHostels();
    }

    private function seedCampuses(): void
    {
        $campuses = [
            ['id' => 'nairobi',  'name' => 'Nairobi (Headquarters)', 'is_hq' => true,  'feedback_email' => 'nairobi@ksg.ac.ke'],
            ['id' => 'mombasa',  'name' => 'Mombasa Campus',          'is_hq' => false, 'feedback_email' => 'mombasa@ksg.ac.ke'],
            ['id' => 'embu',     'name' => 'Embu Campus',             'is_hq' => false, 'feedback_email' => 'embu@ksg.ac.ke'],
            ['id' => 'matuga',   'name' => 'Matuga Campus',           'is_hq' => false, 'feedback_email' => 'matuga@ksg.ac.ke'],
            ['id' => 'baringo',  'name' => 'Baringo Campus',          'is_hq' => false, 'feedback_email' => 'baringo@ksg.ac.ke'],
        ];

        foreach ($campuses as $campus) {
            Campus::create($campus);
        }
    }

    private function seedDepartments(): void
    {
        $departments = [
            ['name' => 'ICT Department',                    'slug' => 'ict',         'sections' => []],
            ['name' => 'Hospitality Department',            'slug' => 'hospitality', 'sections' => ['Housekeeping', 'Customer Service', 'Catering']],
            ['name' => 'Research & Consultancy',            'slug' => 'research',    'sections' => []],
            ['name' => 'Training & Business Development',   'slug' => 'training',    'sections' => ['Library', 'Admissions', 'Training', 'Examinations']],
            ['name' => 'Finance & Accounting',              'slug' => 'finance',     'sections' => []],
            ['name' => 'Administration & Support Services', 'slug' => 'admin',       'sections' => ['Maintenance', 'Security', 'Corporate Communication']],
        ];

        foreach ($departments as $d) {
            $dept = Department::create(['name' => $d['name'], 'slug' => $d['slug']]);
            foreach ($d['sections'] as $sectionName) {
                Section::create(['department_id' => $dept->id, 'name' => $sectionName]);
            }
        }
    }

    private function seedServices(): void
    {
        $services = [
            ['name' => 'Training & Courses',    'tag' => 'Enrolment', 'slug' => 'training'],
            ['name' => 'Accommodation',          'tag' => 'Booking',   'slug' => 'hospitality'],
            ['name' => 'Conference & Events',    'tag' => 'Rooms',     'slug' => 'admin'],
            ['name' => 'Research & Consultancy', 'tag' => 'Advisory',  'slug' => 'research'],
            ['name' => 'ICT Support',            'tag' => 'Support',   'slug' => 'ict'],
        ];

        foreach ($services as $s) {
            $dept = Department::where('slug', $s['slug'])->first();
            Service::create(['name' => $s['name'], 'tag' => $s['tag'], 'department_id' => $dept->id]);
        }
    }

    private function seedUsers(): void
    {
        $ict         = Department::where('slug', 'ict')->first();
        $finance     = Department::where('slug', 'finance')->first();
        $hospitality = Department::where('slug', 'hospitality')->first();

        User::create(['first_name' => 'System',   'last_name' => 'Administrator', 'email' => 'superadmin@ksg.ac.ke',    'password' => Hash::make('SuperAdmin@2025'),  'role' => 'super_admin',  'is_active' => true, 'campus_id' => 'nairobi',  'department_id' => $ict->id]);
        User::create(['first_name' => 'Nairobi',  'last_name' => 'Admin',         'email' => 'admin.nairobi@ksg.ac.ke', 'password' => Hash::make('CampusAdmin@2025'), 'role' => 'campus_admin', 'is_active' => true, 'campus_id' => 'nairobi',  'department_id' => $ict->id]);
        User::create(['first_name' => 'Mombasa',  'last_name' => 'Admin',         'email' => 'admin.mombasa@ksg.ac.ke', 'password' => Hash::make('CampusAdmin@2025'), 'role' => 'campus_admin', 'is_active' => true, 'campus_id' => 'mombasa',  'department_id' => $ict->id]);
        User::create(['first_name' => 'Jane',     'last_name' => 'Mutua',         'email' => 'jane.mutua@ksg.ac.ke',    'password' => Hash::make('DeptHead@2025'),    'role' => 'dept_head',    'is_active' => true, 'campus_id' => 'nairobi',  'department_id' => $finance->id]);
        User::create(['first_name' => 'John',     'last_name' => 'Otieno',        'email' => 'john.otieno@ksg.ac.ke',   'password' => Hash::make('Staff@2025'),       'role' => 'staff',        'is_active' => true, 'campus_id' => 'mombasa',  'department_id' => $hospitality->id]);
        User::create(['first_name' => 'Peter',    'last_name' => 'Kamau',         'email' => 'peter.kamau@ksg.ac.ke',   'password' => Hash::make('Staff@2025'),       'role' => 'staff',        'is_active' => true, 'campus_id' => 'nairobi',  'department_id' => $ict->id]);
    }

    private function seedHostels(): void
    {
        $hostel = Hostel::create(['name' => 'Harambee House', 'location' => 'Nairobi Campus, Lower Kabete Road', 'description' => 'Main guest hostel at KSG Nairobi headquarters.', 'campus_id' => 'nairobi']);

        $rooms = [
            ['room_number' => '101', 'class' => 'standard',  'capacity' => 1, 'price' => 2500, 'amenities' => ['Wi-Fi', 'TV']],
            ['room_number' => '102', 'class' => 'standard',  'capacity' => 2, 'price' => 3500, 'amenities' => ['Wi-Fi', 'TV', 'En-suite']],
            ['room_number' => '201', 'class' => 'deluxe',    'capacity' => 2, 'price' => 4000, 'amenities' => ['Wi-Fi', 'TV', 'En-suite', 'Balcony']],
            ['room_number' => '202', 'class' => 'deluxe',    'capacity' => 2, 'price' => 4000, 'amenities' => ['Wi-Fi', 'TV', 'En-suite', 'Balcony']],
            ['room_number' => '301', 'class' => 'executive', 'capacity' => 2, 'price' => 5000, 'amenities' => ['Wi-Fi', 'TV', 'En-suite', 'Balcony', 'Mini Bar']],
            ['room_number' => '302', 'class' => 'executive', 'capacity' => 2, 'price' => 5000, 'amenities' => ['Wi-Fi', 'TV', 'En-suite', 'Balcony', 'Mini Bar']],
        ];

        foreach ($rooms as $room) {
            Room::create([...$room, 'hostel_id' => $hostel->id, 'status' => 'available']);
        }
    }
}