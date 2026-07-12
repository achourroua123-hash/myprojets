<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;
use App\Models\Employee;

class EmployeeController extends Controller
{  
    public function index()
    {
        $employees = Employee::all();
        return response()->json($employees); 
    }   
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|min:2|max:255',
            'address' => 'required|string|min:2|max:255',
            'mobile' => 'required|string|regex:/^[0-9+\-\s]{7,15}$/',
        ]);

        $employees = new Employee([
            'name' => $validated['name'],
            'address' => $validated['address'],
            'mobile' => $validated['mobile'],
        ]);
        $employees->save();
        return response()->json(['message' => 'Employee created!'], 201);
    }

    public function show($id)
    {
        $contact = Employee::find($id);
        if (! $contact) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        return response()->json($contact);
    }

    public function update(Request $request, $id)
    {
       $validated = $request->validate([
           'name' => 'required|string|min:2|max:255',
           'address' => 'required|string|min:2|max:255',
           'mobile' => 'required|string|regex:/^[0-9+\-\s]{7,15}$/',
       ]);

       $employees = Employee::find($id);
       if (! $employees) {
           return response()->json(['message' => 'Employee not found'], 404);
       }
       $employees->update($validated);
       return response()->json(['message' => 'Employee updated']);
    }

    public function destroy($id)
    {
        $employees = Employee::find($id);
        if (! $employees) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        $employees->delete();
        return response()->json(['message' => 'Employee deleted']);
    }
}