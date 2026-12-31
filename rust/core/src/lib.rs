//! Argon2id for the extension, exposed as a plain C ABI (no wasm-bindgen).
use argon2::{Algorithm, Argon2, Params, Version};
use std::alloc::{alloc as raw_alloc, dealloc as raw_dealloc, Layout};

#[no_mangle]
pub extern "C" fn alloc(len: usize) -> *mut u8 {
    unsafe { raw_alloc(Layout::from_size_align_unchecked(len.max(1), 8)) }
}

/// # Safety
/// `ptr` must come from `alloc` with the same `len`. The buffer is wiped first.
#[no_mangle]
pub unsafe extern "C" fn dealloc(ptr: *mut u8, len: usize) {
    for i in 0..len {
        ptr.add(i).write_volatile(0);
    }
    raw_dealloc(ptr, Layout::from_size_align_unchecked(len.max(1), 8));
}

/// # Safety
/// Every pointer must be valid for its length.
#[no_mangle]
pub unsafe extern "C" fn argon2id(
    pw: *const u8, pw_len: usize, salt: *const u8, salt_len: usize,
    mem_kib: u32, iters: u32, lanes: u32, out: *mut u8, out_len: usize,
) -> i32 {
    let Ok(params) = Params::new(mem_kib, iters, lanes, Some(out_len)) else { return 1 };
    let a = Argon2::new(Algorithm::Argon2id, Version::V0x13, params);
    let s = std::slice::from_raw_parts;
    match a.hash_password_into(s(pw, pw_len), s(salt, salt_len), std::slice::from_raw_parts_mut(out, out_len)) {
        Ok(()) => 0,
        Err(_) => 2,
    }
}
